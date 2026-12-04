# Security Specification — Kaam (کام) Marketplace

## 1. Data Invariants
1. **PII & KYC Isolation**: Private contact data (`email`, `phone`, `address`) lives strictly in `/users/{userId}` (owner-only) and `/jobs/{jobId}/private/contact` (customer + assigned worker only). CNIC front/back identity images (`kyc`) and FCM push registration tokens (`fcm`) live strictly in `/users/{userId}/private/{docId}` (`isOwner(userId)` only, `list: false`). Public `/workers` and open `/jobs` never store phone numbers, emails, CNICs, or street addresses.
2. **Identity Integrity**: Every document creation enforces `uid`/`customerId`/`workerId == request.auth.uid`, `request.auth.token.email_verified == true`, and server-enforced timestamps (`request.time`).
3. **Master Gate & Atomic Offer Acceptance**: Offers under `/jobs/{jobId}/offers/{workerId}` require a registered `/workers/{workerId}` profile and an `open` parent `/jobs/{jobId}`. Accepting an offer requires an atomic batch write verified via `getAfter()` so job `assignedWorkerId` and offer `status == 'accepted'` always stay synchronized.
4. **Terminal State Locking**: Once a job reaches `completed` or `cancelled`, or an offer reaches `accepted` or `declined`, no further updates are permitted (`withdrawn` offers may only be re-submitted as `pending` by the owning worker while the parent job remains `open`).
5. **Verified Reviews & Owner-Only Notifications**: A review in `/reviews/{jobId}` can only be created once by the `customerId` of a `completed` job for the actual `assignedWorkerId`, and is immutable afterwards. Worker notification logs in `/users/{userId}/notifications/{notificationId}` are readable/writable strictly by `isOwner(userId)`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated read of `/jobs`, `/users`, or `/conversations` (or non-public `/reviews`)**: No auth token -> denied (only non-PII `/workers` directory and `isPublic == true` `/reviews` are publicly readable).
2. **Cross-user PII read on `/users/{otherUserId}`**: Authenticated user reads another user's private profile -> denied.
3. **Unverified email write**: `email_verified == false` attempts to create a job or worker profile -> denied.
4. **Shadow field injection on `/workers/{uid}`**: Payload includes extra field `isVerified: true` -> denied by `hasOnly`.
5. **Identity spoofing on `/jobs/{jobId}`**: User A sets `customerId: "userB"` -> denied.
6. **Pre-assigning worker or skipping status on job create**: Job created with `status: "accepted"` or `assignedWorkerId: "w1"` -> denied.
7. **ID poisoning**: Document ID exceeds 128 chars or contains spaces/slashes -> denied by `isValidId()`.
8. **Customer contact snooping**: Random worker reads `/jobs/{jobId}/private/contact` before their offer is accepted -> denied.
9. **Offer without worker profile**: Non-worker user creates `/jobs/{jobId}/offers/{uid}` without an existing `/workers/{uid}` document -> denied.
10. **Non-atomic offer accept**: Customer marks offer `accepted` without atomically updating parent job `assignedWorkerId` -> denied by `getAfter()`.
11. **Mutating completed job**: Customer or worker tries to update `offeredPrice` or `status` after `status == "completed"` -> denied.
12. **Fake review creation**: User creates `/reviews/{jobId}` for an `open` job or for a `workerId` who was not `assignedWorkerId` -> denied.

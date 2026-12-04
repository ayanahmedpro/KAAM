import { i as handleFirestoreError, n as db, t as OperationType } from "./firebase-udFV_ouz.js";
import { n as auth } from "./firebaseAuth-CI3iREhj.js";
import { Bn as validateReferralClaimInput, C as buildConversationId, Gn as validateWorkerBadgeModeration, In as validateContactMessageInput, Kn as validateWorkerCredentialUpload, Mn as validateArrivalPinEntry, Nn as validateArrivalUpdateInput, On as toggleFavoriteWorkerId, Pn as validateCancellationReason, Qt as isValidVoiceDataUrl, Tt as generateReferralCode, Vn as validateRepairPhotoMessageInput, Yt as isValidCnicImageDataUrl, Zt as isValidTaskPhotoDataUrl, _t as formatCurrencyRs, bn as sanitizeText, gn as resolveLocationCoordinates, in as normalizeOccasionThemeId, on as normalizeReferralCode, un as prepareWorkerOfferWritePlan, wt as generateArrivalPin, xn as sanitizeThemeCustomNote } from "./kaamLogic-CZR4QLYr.js";
import { collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where, writeBatch } from "firebase/firestore";
// src/services/firestoreService.ts
function dispatchServerPushEvent(params) {
	return import("./fcmService-DTkAGsXO.js").then((m) => m.dispatchServerPushEvent(params)).catch(() => void 0);
}
function generateSafeId(prefix) {
	return `${prefix}_${typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID().replace(/-/g, "").slice(0, 14) : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`}`.replace(/[^a-zA-Z0-9_-]/g, "");
}
var inFlightEnsureUser = /* @__PURE__ */ new Map();
async function ensureUserAccount(params) {
	const existingPromise = inFlightEnsureUser.get(params.uid);
	if (existingPromise) return existingPromise;
	const run = (async () => {
		const path = `users/${params.uid}`;
		const ref = doc(db, "users", params.uid);
		const hasValidKyc = Boolean(params.cnicFrontDataUrl && params.cnicBackDataUrl) && isValidCnicImageDataUrl(params.cnicFrontDataUrl || "") && isValidCnicImageDataUrl(params.cnicBackDataUrl || "");
		try {
			const snap = await getDoc(ref);
			if (snap.exists()) {
				const current = snap.data();
				if (params.accountType && params.accountType !== current.accountType || params.defaultArea && !current.defaultArea || params.phone && !current.phone || params.address && !current.address || hasValidKyc && !current.cnicSubmitted || current.address === void 0 || hasValidKyc) {
					const batch = writeBatch(db);
					const userUpdates = {
						displayName: current.displayName && current.displayName !== "Kaam Member" ? current.displayName : sanitizeText(params.displayName || current.displayName || "Kaam User", 80),
						phone: current.phone || sanitizeText(params.phone || "", 30),
						defaultArea: current.defaultArea || sanitizeText(params.defaultArea || "", 100),
						address: current.address || sanitizeText(params.address || "", 200),
						accountType: params.accountType || current.accountType,
						cnicSubmitted: Boolean(current.cnicSubmitted || hasValidKyc),
						updatedAt: serverTimestamp()
					};
					if (hasValidKyc && !current.cnicSubmitted) {
						userUpdates.verificationStatus = "pending";
						userUpdates.verificationNotes = "";
					}
					batch.update(ref, userUpdates);
					if (hasValidKyc) {
						const kycRef = doc(db, "users", params.uid, "private", "kyc");
						if ((await getDoc(kycRef)).exists()) batch.update(kycRef, {
							cnicFrontDataUrl: params.cnicFrontDataUrl,
							cnicBackDataUrl: params.cnicBackDataUrl,
							updatedAt: serverTimestamp()
						});
						else batch.set(kycRef, {
							uid: params.uid,
							cnicFrontDataUrl: params.cnicFrontDataUrl,
							cnicBackDataUrl: params.cnicBackDataUrl,
							submittedAt: serverTimestamp(),
							updatedAt: serverTimestamp()
						});
					}
					await batch.commit();
					return (await getDoc(ref)).data() || current;
				}
				return current;
			}
			const batch = writeBatch(db);
			const payload = {
				uid: params.uid,
				displayName: sanitizeText(params.displayName || "Kaam User", 80) || "Kaam User",
				email: sanitizeText(params.email, 120),
				phone: sanitizeText(params.phone || "", 30),
				defaultArea: sanitizeText(params.defaultArea || "", 100),
				address: sanitizeText(params.address || "", 200),
				accountType: params.accountType || "customer",
				cnicSubmitted: hasValidKyc,
				verificationStatus: "pending",
				verificationNotes: "",
				verifiedBy: "",
				acceptedTermsAt: serverTimestamp(),
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			};
			batch.set(ref, payload);
			if (hasValidKyc) batch.set(doc(db, "users", params.uid, "private", "kyc"), {
				uid: params.uid,
				cnicFrontDataUrl: params.cnicFrontDataUrl,
				cnicBackDataUrl: params.cnicBackDataUrl,
				submittedAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			await batch.commit();
			return (await getDoc(ref)).data() || payload;
		} catch (error) {
			handleFirestoreError(error, OperationType.WRITE, path);
		} finally {
			inFlightEnsureUser.delete(params.uid);
		}
	})();
	inFlightEnsureUser.set(params.uid, run);
	return run;
}
async function updateUserAccount(uid, updates) {
	const path = `users/${uid}`;
	try {
		await updateDoc(doc(db, "users", uid), {
			displayName: sanitizeText(updates.displayName, 80) || "Kaam User",
			phone: sanitizeText(updates.phone, 30),
			defaultArea: sanitizeText(updates.defaultArea, 100),
			address: sanitizeText(updates.address, 200),
			accountType: updates.accountType,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function saveUserTrustedContacts(uid, contacts) {
	const path = `users/${uid}`;
	const sanitized = contacts.slice(0, 5).map((c, idx) => ({
		id: sanitizeText(c.id || `tc_${Date.now()}_${idx}`, 64).replace(/[^a-zA-Z0-9_-]/g, "") || `tc_${idx}`,
		name: sanitizeText(c.name, 60),
		phone: sanitizeText(c.phone, 30),
		relation: sanitizeText(c.relation || "Family", 40) || "Family"
	}));
	try {
		await updateDoc(doc(db, "users", uid), {
			trustedContacts: sanitized,
			updatedAt: serverTimestamp()
		});
		return sanitized;
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function saveUserSavedPlaces(uid, places) {
	const path = `users/${uid}`;
	const sanitized = places.slice(0, 6).map((p, idx) => {
		const clean = {
			id: sanitizeText(p.id || `pl_${Date.now()}_${idx}`, 64).replace(/[^a-zA-Z0-9_-]/g, "") || `pl_${idx}`,
			label: sanitizeText(p.label, 40) || "Saved Place",
			city: sanitizeText(p.city, 60),
			area: sanitizeText(p.area, 100),
			address: sanitizeText(p.address || "", 200)
		};
		if (typeof p.lat === "number" && Number.isFinite(p.lat) && p.lat >= -90 && p.lat <= 90) clean.lat = Number(p.lat.toFixed(6));
		if (typeof p.lng === "number" && Number.isFinite(p.lng) && p.lng >= -180 && p.lng <= 180) clean.lng = Number(p.lng.toFixed(6));
		return clean;
	});
	try {
		await updateDoc(doc(db, "users", uid), {
			savedPlaces: sanitized,
			updatedAt: serverTimestamp()
		});
		return sanitized;
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function upsertWorkerProfile(params) {
	const path = `workers/${params.uid}`;
	const ref = doc(db, "workers", params.uid);
	const uniqueTrades = Array.from(/* @__PURE__ */ new Set([params.primaryTrade, ...params.trades])).slice(0, 4);
	const clampedRate = Math.min(5e5, Math.max(100, Math.round(params.baseRate)));
	const clampedExp = Math.min(60, Math.max(0, Math.round(params.experienceYears)));
	const cleanTitle = sanitizeText(params.workerTitle, 80) || "Skilled Service Worker";
	const cleanCity = sanitizeText(params.city, 60);
	const cleanArea = sanitizeText(params.area, 100);
	const resolved = resolveLocationCoordinates({
		city: cleanCity,
		area: cleanArea,
		explicitLat: params.lat,
		explicitLng: params.lng,
		locationName: params.locationName,
		seed: params.uid
	});
	try {
		if ((await getDoc(ref)).exists()) await updateDoc(ref, {
			displayName: sanitizeText(params.displayName, 80),
			workerTitle: cleanTitle,
			photoUrl: sanitizeText(params.photoUrl, 500),
			primaryTrade: params.primaryTrade,
			trades: uniqueTrades,
			city: cleanCity,
			area: cleanArea,
			lat: resolved.lat,
			lng: resolved.lng,
			locationName: sanitizeText(resolved.locationName, 140),
			baseRate: clampedRate,
			experienceYears: clampedExp,
			bio: sanitizeText(params.bio, 300),
			isAvailable: params.isAvailable,
			updatedAt: serverTimestamp()
		});
		else {
			let initialBadgeStatus = "unverified";
			let initialCertTitle = "";
			let initialDocCount = 0;
			try {
				const credSnap = await getDoc(doc(db, "users", params.uid, "private", "workerCredentials"));
				if (credSnap.exists()) {
					const credData = credSnap.data();
					if (credData.status === "pending" && Array.isArray(credData.docs) && credData.docs.length > 0) {
						initialBadgeStatus = "pending";
						initialCertTitle = sanitizeText(credData.docs.map((d) => d.title).join(" · "), 100);
						initialDocCount = Math.min(3, credData.docs.length);
					}
				}
			} catch {}
			await setDoc(ref, {
				uid: params.uid,
				displayName: sanitizeText(params.displayName, 80),
				workerTitle: cleanTitle,
				photoUrl: sanitizeText(params.photoUrl, 500),
				primaryTrade: params.primaryTrade,
				trades: uniqueTrades,
				city: cleanCity,
				area: cleanArea,
				lat: resolved.lat,
				lng: resolved.lng,
				locationName: sanitizeText(resolved.locationName, 140),
				baseRate: clampedRate,
				experienceYears: clampedExp,
				bio: sanitizeText(params.bio, 300),
				isAvailable: params.isAvailable,
				isVerified: false,
				verificationBadgeStatus: initialBadgeStatus,
				certificationTitle: initialCertTitle,
				verificationDocCount: initialDocCount,
				verificationFeedback: "",
				verifiedBy: "",
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function syncWorkerCompletionStats(params) {
	const path = `workers/${params.workerId}`;
	try {
		await updateDoc(doc(db, "workers", params.workerId), {
			completedJobsCount: Math.min(1e5, Math.max(0, Math.round(params.completedJobsCount))),
			cancelledJobsCount: Math.min(1e5, Math.max(0, Math.round(params.cancelledJobsCount))),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function updateWorkerLiveLocation(params) {
	const path = `workers/${params.uid}`;
	try {
		const updates = {
			lat: Number(params.lat.toFixed(6)),
			lng: Number(params.lng.toFixed(6)),
			locationName: sanitizeText(params.locationName, 140),
			updatedAt: serverTimestamp()
		};
		if (params.area && params.area.trim().length >= 2) updates.area = sanitizeText(params.area, 100);
		await updateDoc(doc(db, "workers", params.uid), updates);
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function toggleWorkerAvailability(uid, isAvailable) {
	const path = `workers/${uid}`;
	try {
		await updateDoc(doc(db, "workers", uid), {
			isAvailable,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function createServiceJob(params) {
	const jobId = generateSafeId("job");
	const jobPath = `jobs/${jobId}`;
	const batch = writeBatch(db);
	const cleanScope = params.scopeItems.map((s) => sanitizeText(s, 120)).filter(Boolean).slice(0, 10);
	const customName = params.serviceType === "other" ? sanitizeText(params.customServiceName || "", 80) : "";
	const cleanCity = sanitizeText(params.city, 60);
	const cleanArea = sanitizeText(params.area, 100);
	const resolved = resolveLocationCoordinates({
		city: cleanCity,
		area: cleanArea,
		explicitLat: params.lat,
		explicitLng: params.lng,
		locationName: params.locationName,
		seed: jobId
	});
	const validIssuePhotos = (params.issuePhotoDataUrls || []).filter((url) => isValidTaskPhotoDataUrl(url)).slice(0, 2);
	const validVoiceUrl = params.voiceNoteDataUrl && isValidVoiceDataUrl(params.voiceNoteDataUrl) ? params.voiceNoteDataUrl : "";
	const safeVoiceSec = validVoiceUrl ? Math.min(60, Math.max(0, Math.round(params.voiceNoteDurationSec || 0))) : 0;
	const jobRef = doc(db, "jobs", jobId);
	const contactRef = doc(db, "jobs", jobId, "private", "contact");
	const jobDoc = {
		id: jobId,
		customerId: params.customerId,
		customerName: sanitizeText(params.customerName || "Customer", 80),
		serviceType: params.serviceType,
		customServiceName: customName,
		title: sanitizeText(params.title, 120),
		scopeItems: cleanScope.length > 0 ? cleanScope : ["General service task"],
		description: sanitizeText(params.description, 600),
		city: cleanCity,
		area: cleanArea,
		lat: resolved.lat,
		lng: resolved.lng,
		locationName: sanitizeText(resolved.locationName, 140),
		urgency: params.urgency,
		scheduledFor: sanitizeText(params.scheduledFor, 40),
		offeredPrice: Math.min(1e6, Math.max(100, Math.round(params.offeredPrice))),
		status: "open",
		paymentStatus: "unpaid",
		assignedWorkerId: "",
		assignedWorkerName: "",
		agreedPrice: 0,
		preferredWorkerId: sanitizeText(params.preferredWorkerId || "", 128),
		siteAccessConfirmed: Boolean(params.siteAccessConfirmed),
		equipmentReadyConfirmed: Boolean(params.equipmentReadyConfirmed),
		readinessNote: sanitizeText(params.readinessNote || "", 200),
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	};
	if (validIssuePhotos.length > 0) jobDoc.issuePhotoDataUrls = validIssuePhotos;
	if (validVoiceUrl) {
		jobDoc.voiceNoteDataUrl = validVoiceUrl;
		jobDoc.voiceNoteDurationSec = safeVoiceSec;
	}
	if (params.timeWindow) jobDoc.timeWindow = params.timeWindow;
	if (params.recurrence) jobDoc.recurrence = params.recurrence;
	batch.set(jobRef, jobDoc);
	batch.set(contactRef, {
		customerId: params.customerId,
		address: sanitizeText(params.address, 200),
		phone: sanitizeText(params.phone, 30),
		notes: sanitizeText(params.contactNotes || "", 250),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "job_posted",
			jobId
		});
		return jobId;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, jobPath);
	}
}
async function saveJobPrivateContact(params) {
	const path = `jobs/${params.jobId}/private/contact`;
	try {
		await setDoc(doc(db, "jobs", params.jobId, "private", "contact"), {
			customerId: params.customerId,
			address: sanitizeText(params.address, 200),
			phone: sanitizeText(params.phone, 30),
			notes: sanitizeText(params.notes || "", 250),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function updateOpenJobOfferPrice(jobId, offeredPrice) {
	const path = `jobs/${jobId}`;
	try {
		await updateDoc(doc(db, "jobs", jobId), {
			offeredPrice: Math.min(1e6, Math.max(100, Math.round(offeredPrice))),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function boostOpenJobOfferPrice(params) {
	const path = `jobs/${params.jobId}`;
	const nextPrice = Math.min(1e6, Math.max(100, Math.round(params.currentOfferedPrice + params.boostDelta)));
	const nextCount = Math.min(50, Math.max(0, Math.round((params.currentBoostCount || 0) + 1)));
	try {
		await updateDoc(doc(db, "jobs", params.jobId), {
			offeredPrice: nextPrice,
			boostCount: nextCount,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function cancelJobWithReason(params) {
	const check = validateCancellationReason({
		reason: params.reason,
		note: params.note
	});
	if (!check.valid || !check.reason) throw new Error(check.error || "Select a valid cancellation reason.");
	const path = `jobs/${params.jobId}`;
	try {
		await updateDoc(doc(db, "jobs", params.jobId), {
			status: "cancelled",
			cancellationReason: check.reason,
			cancellationNote: check.sanitizedNote,
			cancelledByRole: params.actorRole,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function updateJobStatus(jobId, status) {
	const path = `jobs/${jobId}`;
	try {
		await updateDoc(doc(db, "jobs", jobId), {
			status,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function verifyArrivalPinAndStartJob(jobId, enteredPin) {
	const check = validateArrivalPinEntry(enteredPin);
	if (!check.valid) throw new Error(check.error || "Enter a valid 4-digit arrival PIN.");
	const path = `jobs/${jobId}`;
	try {
		await updateDoc(doc(db, "jobs", jobId), {
			status: "in_progress",
			verifiedArrivalPin: check.normalizedPin,
			updatedAt: serverTimestamp()
		});
		dispatchServerPushEvent({
			eventType: "job_started",
			jobId
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function completeJobWithPayment(jobId, paid, options) {
	const path = `jobs/${jobId}`;
	const updates = {
		status: "completed",
		paymentStatus: paid ? "paid" : "unpaid",
		updatedAt: serverTimestamp()
	};
	if (options?.paymentMethod) updates.paymentMethod = options.paymentMethod;
	if (typeof options?.paymentReference === "string" && options.paymentReference.trim()) updates.paymentReference = sanitizeText(options.paymentReference, 80);
	if (options?.completionPhotoDataUrls && options.completionPhotoDataUrls.length > 0) {
		const validPhotos = options.completionPhotoDataUrls.filter((url) => isValidTaskPhotoDataUrl(url)).slice(0, 2);
		if (validPhotos.length > 0) updates.completionPhotoDataUrls = validPhotos;
	}
	try {
		await updateDoc(doc(db, "jobs", jobId), updates);
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function confirmJobPaid(jobId, options) {
	const path = `jobs/${jobId}`;
	const updates = {
		paymentStatus: "paid",
		updatedAt: serverTimestamp()
	};
	if (options?.paymentMethod) updates.paymentMethod = options.paymentMethod;
	if (typeof options?.paymentReference === "string" && options.paymentReference.trim()) updates.paymentReference = sanitizeText(options.paymentReference, 80);
	if (options?.completionPhotoDataUrls && options.completionPhotoDataUrls.length > 0) {
		const validPhotos = options.completionPhotoDataUrls.filter((url) => isValidTaskPhotoDataUrl(url)).slice(0, 2);
		if (validPhotos.length > 0) updates.completionPhotoDataUrls = validPhotos;
	}
	try {
		await updateDoc(doc(db, "jobs", jobId), updates);
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function submitOrUpdateWorkerOffer(params) {
	if (!auth.currentUser) throw new Error("Please sign in first to send a price offer.");
	if (!auth.currentUser.emailVerified) throw new Error("Please verify your email address before sending a price offer.");
	if (auth.currentUser.uid !== params.worker.uid) throw new Error("Your signed-in account does not match this worker profile.");
	if (params.job.status !== "open") throw new Error("This task is no longer open for new offers.");
	const path = `jobs/${params.job.id}/offers/${params.worker.uid}`;
	const offerRef = doc(db, "jobs", params.job.id, "offers", params.worker.uid);
	const workerRef = doc(db, "workers", params.worker.uid);
	class OfferValidationError extends Error {}
	try {
		const [workerSnap, existing] = await Promise.all([getDoc(workerRef), getDoc(offerRef)]);
		if (!workerSnap.exists()) throw new OfferValidationError("Please save your worker profile before sending a price offer.");
		const plan = prepareWorkerOfferWritePlan({
			job: params.job,
			worker: params.worker,
			proposedPrice: params.proposedPrice,
			etaMinutes: params.etaMinutes,
			note: params.note,
			expiresAtMs: params.expiresAtMs,
			hasExistingOffer: existing.exists(),
			existingOfferStatus: existing.exists() ? String(existing.data().status || "") : null
		});
		if (!plan.ok) throw new OfferValidationError(plan.error);
		if (plan.mode === "update") await updateDoc(offerRef, {
			...plan.updateFields,
			updatedAt: serverTimestamp()
		});
		else await setDoc(offerRef, {
			...plan.createFields,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		dispatchServerPushEvent({
			eventType: "worker_offer_submitted",
			jobId: params.job.id
		});
	} catch (error) {
		if (error instanceof OfferValidationError) throw error;
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function withdrawWorkerOffer(jobId, workerId) {
	const path = `jobs/${jobId}/offers/${workerId}`;
	try {
		await updateDoc(doc(db, "jobs", jobId, "offers", workerId), {
			status: "withdrawn",
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function acceptWorkerOffer(job, acceptedOffer, allOffers) {
	const path = `jobs/${job.id}`;
	const batch = writeBatch(db);
	batch.update(doc(db, "jobs", job.id), {
		status: "accepted",
		assignedWorkerId: acceptedOffer.workerId,
		assignedWorkerName: sanitizeText(acceptedOffer.workerName, 80),
		agreedPrice: acceptedOffer.proposedPrice,
		updatedAt: serverTimestamp()
	});
	batch.set(doc(db, "jobs", job.id, "private", "pin"), {
		customerId: job.customerId,
		assignedWorkerId: acceptedOffer.workerId,
		pin: generateArrivalPin(),
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "jobs", job.id, "offers", acceptedOffer.workerId), {
		status: "accepted",
		updatedAt: serverTimestamp()
	});
	for (const other of allOffers) if (other.workerId !== acceptedOffer.workerId && other.status === "pending") batch.update(doc(db, "jobs", job.id, "offers", other.workerId), {
		status: "declined",
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "offer_accepted",
			jobId: job.id
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
	try {
		await sendInboxTextMessage({
			conversation: await getOrCreateConversation({
				clientId: job.customerId,
				clientName: job.customerName || "Customer",
				worker: {
					uid: acceptedOffer.workerId,
					displayName: acceptedOffer.workerName || "Skilled Worker",
					workerTitle: ""
				}
			}),
			senderId: job.customerId,
			senderName: sanitizeText(job.customerName || "Customer", 80),
			text: sanitizeText(`Bid accepted for "${job.title}" (${formatCurrencyRs(acceptedOffer.proposedPrice)}). Share the 4-digit arrival PIN on your booking card when the worker arrives.`, 800)
		});
	} catch {}
}
async function declineWorkerOffer(jobId, workerId) {
	const path = `jobs/${jobId}/offers/${workerId}`;
	try {
		await updateDoc(doc(db, "jobs", jobId, "offers", workerId), {
			status: "declined",
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function acceptDirectJobRequest(params) {
	if (params.job.status !== "open") throw new Error("This task is no longer open for acceptance.");
	if (params.job.preferredWorkerId !== params.worker.uid) throw new Error("Only the requested worker can directly accept this task.");
	const path = `jobs/${params.job.id}`;
	try {
		await updateDoc(doc(db, "jobs", params.job.id), {
			status: "accepted",
			assignedWorkerId: params.worker.uid,
			assignedWorkerName: sanitizeText(params.worker.displayName || "Skilled Worker", 80),
			agreedPrice: params.job.offeredPrice,
			updatedAt: serverTimestamp()
		});
		dispatchServerPushEvent({
			eventType: "direct_job_accepted",
			jobId: params.job.id
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
	try {
		await sendInboxTextMessage({
			conversation: await getOrCreateConversation({
				clientId: params.job.customerId,
				clientName: params.job.customerName || "Customer",
				worker: {
					uid: params.worker.uid,
					displayName: params.worker.displayName || "Skilled Worker",
					workerTitle: params.worker.workerTitle || ""
				}
			}),
			senderId: params.worker.uid,
			senderName: sanitizeText(params.worker.displayName || "Skilled Worker", 80),
			text: sanitizeText(`Accepted your direct request "${params.job.title}" at ${formatCurrencyRs(params.job.offeredPrice)}. Heading to ${params.job.area}, ${params.job.city}.`, 800)
		});
	} catch {}
}
async function ensureJobArrivalPin(params) {
	if (!params.jobId || !params.customerId || !params.assignedWorkerId) return;
	const path = `jobs/${params.jobId}/private/pin`;
	const pinRef = doc(db, "jobs", params.jobId, "private", "pin");
	try {
		if ((await getDoc(pinRef)).exists()) return;
		await setDoc(pinRef, {
			customerId: params.customerId,
			assignedWorkerId: params.assignedWorkerId,
			pin: generateArrivalPin(),
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function submitJobReview(params) {
	if (params.job.status !== "completed") throw new Error("Only completed jobs can be rated and reviewed.");
	if (!params.job.assignedWorkerId) throw new Error("Assigned worker information is required to publish a review.");
	const path = `reviews/${params.job.id}`;
	const payload = {
		jobId: params.job.id,
		workerId: params.job.assignedWorkerId,
		customerId: params.job.customerId,
		customerName: sanitizeText(params.job.customerName, 80) || "Customer",
		serviceType: params.job.serviceType,
		rating: Math.min(5, Math.max(1, Math.round(params.rating))),
		comment: sanitizeText(params.comment, 300),
		isPublic: true,
		createdAt: serverTimestamp()
	};
	if (typeof params.behaviorRating === "number" && Number.isFinite(params.behaviorRating)) payload.behaviorRating = Math.min(5, Math.max(1, Math.round(params.behaviorRating)));
	if (typeof params.behaviorComment === "string" && params.behaviorComment.trim().length > 0) payload.behaviorComment = sanitizeText(params.behaviorComment, 300);
	try {
		await setDoc(doc(db, "reviews", params.job.id), payload);
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function saveJobPhotoVerification(params) {
	const path = `jobs/${params.jobId}`;
	try {
		await updateDoc(doc(db, "jobs", params.jobId), {
			photoVerificationVerdict: params.verdict,
			photoVerificationSummary: sanitizeText(params.summary, 300),
			photoVerificationAtMs: Date.now(),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function fetchJobContact(jobId) {
	const path = `jobs/${jobId}/private/contact`;
	try {
		const snap = await getDoc(doc(db, "jobs", jobId, "private", "contact"));
		return snap.exists() ? snap.data() : null;
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, path);
	}
}
function subscribeJobArrivalPin(jobId, onData, onError) {
	const path = `jobs/${jobId}/private/pin`;
	return onSnapshot(doc(db, "jobs", jobId, "private", "pin"), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
async function getOrCreateConversation(params) {
	const convId = buildConversationId(params.clientId, params.worker.uid);
	const path = `conversations/${convId}`;
	const ref = doc(db, "conversations", convId);
	try {
		const snap = await getDoc(ref);
		if (snap.exists()) return snap.data();
		const payload = {
			id: convId,
			clientId: params.clientId,
			clientName: sanitizeText(params.clientName || "Customer", 80),
			workerId: params.worker.uid,
			workerName: sanitizeText(params.worker.displayName || "Worker", 80),
			workerTitle: sanitizeText(params.worker.workerTitle || "", 80),
			participantIds: [params.clientId, params.worker.uid],
			lastMessageText: "",
			lastSenderId: "",
			lastMessageAt: serverTimestamp(),
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		};
		await setDoc(ref, payload);
		return (await getDoc(ref)).data() || payload;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function sendInboxTextMessage(params) {
	const cleanText = sanitizeText(params.text, 800);
	if (!cleanText) return;
	const msgId = generateSafeId("msg");
	const path = `conversations/${params.conversation.id}/messages/${msgId}`;
	const batch = writeBatch(db);
	batch.set(doc(db, "conversations", params.conversation.id, "messages", msgId), {
		id: msgId,
		conversationId: params.conversation.id,
		clientId: params.conversation.clientId,
		workerId: params.conversation.workerId,
		senderId: params.senderId,
		senderName: sanitizeText(params.senderName || "Member", 80),
		kind: "text",
		text: cleanText,
		offerServiceType: "other",
		offerCustomServiceName: "",
		offerWorkTitle: "",
		offerWorkDetails: "",
		offerPrice: 0,
		offerCity: "",
		offerArea: "",
		clientAccepted: false,
		workerAccepted: false,
		offerStatus: "none",
		linkedJobId: "",
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversation.id), {
		lastMessageText: sanitizeText(cleanText, 300),
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "inbox_message",
			conversationId: params.conversation.id,
			previewText: sanitizeText(cleanText, 180)
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function sendInboxVoiceMessage(params) {
	if (!isValidVoiceDataUrl(params.voiceDataUrl)) throw new Error("Voice note is invalid or exceeds the 450 KB size limit.");
	const msgId = generateSafeId("vmsg");
	const path = `conversations/${params.conversation.id}/messages/${msgId}`;
	const durationSec = Math.min(60, Math.max(1, Math.round(params.voiceDurationSec || 1)));
	const cleanTranscript = sanitizeText(params.voiceTranscript || "", 600);
	const previewText = cleanTranscript ? sanitizeText(`Voice (${durationSec}s): ${cleanTranscript}`, 300) : `Voice note (${durationSec}s)`;
	const batch = writeBatch(db);
	batch.set(doc(db, "conversations", params.conversation.id, "messages", msgId), {
		id: msgId,
		conversationId: params.conversation.id,
		clientId: params.conversation.clientId,
		workerId: params.conversation.workerId,
		senderId: params.senderId,
		senderName: sanitizeText(params.senderName || "Member", 80),
		kind: "voice_note",
		text: `Voice note (${durationSec}s)`,
		voiceDataUrl: params.voiceDataUrl,
		voiceDurationSec: durationSec,
		...cleanTranscript ? { voiceTranscript: cleanTranscript } : {},
		offerServiceType: "other",
		offerCustomServiceName: "",
		offerWorkTitle: "",
		offerWorkDetails: "",
		offerPrice: 0,
		offerCity: "",
		offerArea: "",
		clientAccepted: false,
		workerAccepted: false,
		offerStatus: "none",
		linkedJobId: "",
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversation.id), {
		lastMessageText: previewText,
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "inbox_message",
			conversationId: params.conversation.id,
			previewText
		});
		return msgId;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function updateInboxVoiceTranscript(params) {
	const clean = sanitizeText(params.voiceTranscript, 600);
	if (!clean) return;
	const path = `conversations/${params.conversationId}/messages/${params.messageId}`;
	try {
		await updateDoc(doc(db, "conversations", params.conversationId, "messages", params.messageId), {
			voiceTranscript: clean,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function sendInboxPhotoMessage(params) {
	const checked = validateRepairPhotoMessageInput({
		photoDataUrl: params.photoDataUrl,
		tag: params.photoTag,
		caption: params.caption
	});
	if (!checked.valid) throw new Error(checked.error || "Please pick a valid repair photo.");
	const msgId = generateSafeId("pmsg");
	const path = `conversations/${params.conversation.id}/messages/${msgId}`;
	const batch = writeBatch(db);
	batch.set(doc(db, "conversations", params.conversation.id, "messages", msgId), {
		id: msgId,
		conversationId: params.conversation.id,
		clientId: params.conversation.clientId,
		workerId: params.conversation.workerId,
		senderId: params.senderId,
		senderName: sanitizeText(params.senderName || "Member", 80),
		kind: "photo",
		text: checked.caption,
		photoDataUrl: checked.photoDataUrl,
		photoTag: checked.photoTag,
		offerServiceType: "other",
		offerCustomServiceName: "",
		offerWorkTitle: "",
		offerWorkDetails: "",
		offerPrice: 0,
		offerCity: "",
		offerArea: "",
		clientAccepted: false,
		workerAccepted: false,
		offerStatus: "none",
		linkedJobId: "",
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversation.id), {
		lastMessageText: checked.previewText,
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "inbox_message",
			conversationId: params.conversation.id,
			previewText: checked.previewText
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function sendInboxArrivalUpdate(params) {
	const checked = validateArrivalUpdateInput({
		status: params.status,
		timeLabel: params.timeLabel,
		etaMinutes: params.etaMinutes,
		note: params.note
	});
	if (!checked.valid) throw new Error(checked.error || "Please provide a valid arrival time.");
	const msgId = generateSafeId("amsg");
	const path = `conversations/${params.conversation.id}/messages/${msgId}`;
	const batch = writeBatch(db);
	batch.set(doc(db, "conversations", params.conversation.id, "messages", msgId), {
		id: msgId,
		conversationId: params.conversation.id,
		clientId: params.conversation.clientId,
		workerId: params.conversation.workerId,
		senderId: params.senderId,
		senderName: sanitizeText(params.senderName || "Member", 80),
		kind: "arrival_update",
		text: checked.note,
		arrivalStatus: checked.arrivalStatus,
		arrivalTimeLabel: checked.arrivalTimeLabel,
		arrivalEtaMinutes: checked.arrivalEtaMinutes,
		offerServiceType: "other",
		offerCustomServiceName: "",
		offerWorkTitle: "",
		offerWorkDetails: "",
		offerPrice: 0,
		offerCity: "",
		offerArea: "",
		clientAccepted: false,
		workerAccepted: false,
		offerStatus: "none",
		linkedJobId: "",
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversation.id), {
		lastMessageText: checked.previewText,
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function sendInboxCustomOffer(params) {
	const msgId = generateSafeId("offer");
	const path = `conversations/${params.conversation.id}/messages/${msgId}`;
	const clampedPrice = Math.min(1e6, Math.max(100, Math.round(params.offerPrice)));
	const cleanTitle = sanitizeText(params.workTitle, 120) || "Custom Service Work";
	const cleanDetails = sanitizeText(params.workDetails, 500);
	const cleanCity = sanitizeText(params.city || "Lahore", 60);
	const cleanArea = sanitizeText(params.area || "Neighborhood", 100);
	const isSenderClient = params.senderId === params.conversation.clientId;
	const previewText = `Custom Offer: ${cleanTitle} · Rs. ${clampedPrice.toLocaleString("en-US")}`;
	const batch = writeBatch(db);
	batch.set(doc(db, "conversations", params.conversation.id, "messages", msgId), {
		id: msgId,
		conversationId: params.conversation.id,
		clientId: params.conversation.clientId,
		workerId: params.conversation.workerId,
		senderId: params.senderId,
		senderName: sanitizeText(params.senderName || "Member", 80),
		kind: "custom_offer",
		text: sanitizeText(cleanDetails || cleanTitle, 800),
		offerServiceType: params.serviceType,
		offerCustomServiceName: params.serviceType === "other" ? sanitizeText(params.customServiceName || cleanTitle, 80) : "",
		offerWorkTitle: cleanTitle,
		offerWorkDetails: cleanDetails,
		offerPrice: clampedPrice,
		offerCity: cleanCity,
		offerArea: cleanArea,
		clientAccepted: isSenderClient,
		workerAccepted: !isSenderClient,
		offerStatus: "pending",
		linkedJobId: "",
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversation.id), {
		lastMessageText: sanitizeText(previewText, 300),
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		dispatchServerPushEvent({
			eventType: "inbox_message",
			conversationId: params.conversation.id,
			previewText: sanitizeText(previewText, 180)
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function acceptInboxCustomOfferAndStartJob(params) {
	const { conversation, message, actorUid } = params;
	const jobId = generateSafeId("job");
	const path = `jobs/${jobId}`;
	const batch = writeBatch(db);
	const isClient = actorUid === conversation.clientId;
	const msgRef = doc(db, "conversations", conversation.id, "messages", message.id);
	if (isClient) batch.update(msgRef, {
		clientAccepted: true,
		offerStatus: "active",
		linkedJobId: jobId,
		updatedAt: serverTimestamp()
	});
	else batch.update(msgRef, {
		workerAccepted: true,
		offerStatus: "active",
		linkedJobId: jobId,
		updatedAt: serverTimestamp()
	});
	const city = message.offerCity || "Lahore";
	const area = message.offerArea || "Local Area";
	const resolved = resolveLocationCoordinates({
		city,
		area,
		seed: jobId
	});
	const scopeItems = message.offerWorkDetails ? message.offerWorkDetails.split(/\n|·|,/).map((s) => sanitizeText(s, 120)).filter(Boolean).slice(0, 10) : [sanitizeText(message.offerWorkTitle, 120)];
	batch.set(doc(db, "jobs", jobId), {
		id: jobId,
		customerId: conversation.clientId,
		customerName: sanitizeText(conversation.clientName, 80),
		serviceType: message.offerServiceType,
		customServiceName: message.offerServiceType === "other" ? sanitizeText(message.offerCustomServiceName || message.offerWorkTitle || "Custom Service", 80) : "",
		title: sanitizeText(message.offerWorkTitle, 120),
		scopeItems: scopeItems.length > 0 ? scopeItems : [sanitizeText(message.offerWorkTitle, 120)],
		description: sanitizeText(message.offerWorkDetails, 600),
		city: sanitizeText(city, 60),
		area: sanitizeText(area, 100),
		lat: resolved.lat,
		lng: resolved.lng,
		locationName: sanitizeText(resolved.locationName, 140),
		urgency: "now",
		scheduledFor: "",
		offeredPrice: message.offerPrice,
		status: "in_progress",
		paymentStatus: "unpaid",
		assignedWorkerId: conversation.workerId,
		assignedWorkerName: sanitizeText(conversation.workerName, 80),
		agreedPrice: message.offerPrice,
		preferredWorkerId: conversation.workerId,
		sourceConversationId: conversation.id,
		sourceOfferId: message.id,
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	if (isClient && params.customerContact && params.customerContact.address.trim().length >= 2 && params.customerContact.phone.trim().length >= 5) batch.set(doc(db, "jobs", jobId, "private", "contact"), {
		customerId: conversation.clientId,
		address: sanitizeText(params.customerContact.address, 200),
		phone: sanitizeText(params.customerContact.phone, 30),
		notes: sanitizeText(params.customerContact.notes || "", 250),
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", conversation.id), {
		lastMessageText: sanitizeText(`Offer accepted & work started: ${message.offerWorkTitle}`, 300),
		lastSenderId: actorUid,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
		return jobId;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function declineInboxCustomOffer(params) {
	const path = `conversations/${params.conversationId}/messages/${params.messageId}`;
	const batch = writeBatch(db);
	batch.update(doc(db, "conversations", params.conversationId, "messages", params.messageId), {
		offerStatus: "declined",
		updatedAt: serverTimestamp()
	});
	batch.update(doc(db, "conversations", params.conversationId), {
		lastMessageText: "Custom offer declined",
		lastSenderId: params.senderId,
		lastMessageAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
function subscribeUserConversations(uid, onData, onError) {
	const path = "conversations";
	const q = query(collection(db, path), where("participantIds", "array-contains", uid));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.lastMessageAt) - getTimestampMs(a.lastMessageAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeConversationMessages(conversation, currentUid, onData, onError) {
	const path = `conversations/${conversation.id}/messages`;
	const roleField = conversation.clientId === currentUid ? "clientId" : "workerId";
	const q = query(collection(db, path), where(roleField, "==", currentUid));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(a.createdAt) - getTimestampMs(b.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeAvailableWorkers(onData, onError) {
	const path = "workers";
	const q = query(collection(db, path), where("isAvailable", "==", true));
	return onSnapshot(q, (snapshot) => {
		onData(snapshot.docs.map((d) => d.data()));
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeMarketplaceWorkers(onData, onError) {
	const path = "workers";
	const q = query(collection(db, path), where("isAvailable", "in", [true, false]));
	return onSnapshot(q, (snapshot) => {
		onData(snapshot.docs.map((d) => d.data()));
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeOpenJobs(onData, onError) {
	const path = "jobs";
	const q = query(collection(db, path), where("status", "==", "open"));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeCustomerJobs(customerId, onData, onError) {
	const path = "jobs";
	const q = query(collection(db, path), where("customerId", "==", customerId));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeAssignedWorkerJobs(workerId, onData, onError) {
	const path = "jobs";
	const q = query(collection(db, path), where("assignedWorkerId", "==", workerId));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.updatedAt) - getTimestampMs(a.updatedAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeJobOffersForCustomer(jobId, customerId, onData, onError) {
	const path = `jobs/${jobId}/offers`;
	const q = query(collection(db, "jobs", jobId, "offers"), where("customerId", "==", customerId));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => a.proposedPrice - b.proposedPrice);
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeWorkerOfferForJob(jobId, workerId, onData, onError) {
	const path = `jobs/${jobId}/offers/${workerId}`;
	return onSnapshot(doc(db, "jobs", jobId, "offers", workerId), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
function subscribePublicReviews(onData, onError) {
	const path = "reviews";
	const q = query(collection(db, path), where("isPublic", "==", true));
	return onSnapshot(q, (snapshot) => {
		onData(snapshot.docs.map((d) => d.data()));
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
var VALID_TRADES_SET = /* @__PURE__ */ new Set([
	"plumber",
	"carpenter",
	"cleaner",
	"ironer",
	"electrician",
	"painter",
	"ac_repair",
	"handyman",
	"other"
]);
async function saveUserKycDocuments(params) {
	if (!isValidCnicImageDataUrl(params.cnicFrontDataUrl) || !isValidCnicImageDataUrl(params.cnicBackDataUrl)) throw new Error("Both CNIC Front and CNIC Back must be valid JPG, PNG, or WebP images.");
	const path = `users/${params.uid}/private/kyc`;
	const kycRef = doc(db, "users", params.uid, "private", "kyc");
	const userRef = doc(db, "users", params.uid);
	try {
		const existingKyc = await getDoc(kycRef);
		const batch = writeBatch(db);
		if (existingKyc.exists()) batch.update(kycRef, {
			cnicFrontDataUrl: params.cnicFrontDataUrl,
			cnicBackDataUrl: params.cnicBackDataUrl,
			updatedAt: serverTimestamp()
		});
		else batch.set(kycRef, {
			uid: params.uid,
			cnicFrontDataUrl: params.cnicFrontDataUrl,
			cnicBackDataUrl: params.cnicBackDataUrl,
			submittedAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		batch.update(userRef, {
			cnicSubmitted: true,
			verificationStatus: "pending",
			verificationNotes: "",
			updatedAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
function subscribeUserKycDocuments(uid, onData, onError) {
	const path = `users/${uid}/private/kyc`;
	return onSnapshot(doc(db, "users", uid, "private", "kyc"), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
async function saveWorkerFcmRegistration(params) {
	const path = `users/${params.uid}/private/fcm`;
	const ref = doc(db, "users", params.uid, "private", "fcm");
	const cleanTrades = Array.from(new Set(params.subscribedTrades.filter((t) => VALID_TRADES_SET.has(t)))).slice(0, 9);
	const cleanToken = (params.token || "").slice(0, 512);
	const cleanUa = sanitizeText(params.userAgent || "", 240);
	const cleanCity = sanitizeText(params.subscribedCity || "", 60);
	const cleanArea = sanitizeText(params.subscribedArea || "", 100);
	const roleMode = params.roleMode === "customer" || params.roleMode === "worker" || params.roleMode === "both" ? params.roleMode : "customer";
	try {
		if ((await getDoc(ref)).exists()) await updateDoc(ref, {
			token: cleanToken,
			permission: params.permission,
			pushEnabled: params.pushEnabled,
			subscribedTrades: cleanTrades,
			roleMode,
			subscribedCity: cleanCity,
			subscribedArea: cleanArea,
			userAgent: cleanUa,
			updatedAt: serverTimestamp()
		});
		else await setDoc(ref, {
			uid: params.uid,
			token: cleanToken,
			permission: params.permission,
			pushEnabled: params.pushEnabled,
			subscribedTrades: cleanTrades,
			roleMode,
			subscribedCity: cleanCity,
			subscribedArea: cleanArea,
			userAgent: cleanUa,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
function subscribeWorkerFcmRegistration(uid, onData, onError) {
	const path = `users/${uid}/private/fcm`;
	return onSnapshot(doc(db, "users", uid, "private", "fcm"), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
async function createWorkerNotification(params) {
	const safeId = params.id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || generateSafeId("notif");
	const path = `users/${params.uid}/notifications/${safeId}`;
	const ref = doc(db, "users", params.uid, "notifications", safeId);
	try {
		if ((await getDoc(ref)).exists()) return;
		await setDoc(ref, {
			id: safeId,
			uid: params.uid,
			kind: params.kind,
			title: sanitizeText(params.title, 140) || "New Job Alert",
			body: sanitizeText(params.body, 300) || "Open Marketplace to view details.",
			jobId: sanitizeText(params.jobId || "", 128),
			conversationId: sanitizeText(params.conversationId || "", 128),
			read: false,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function markWorkerNotificationRead(uid, notificationId) {
	const path = `users/${uid}/notifications/${notificationId}`;
	try {
		await updateDoc(doc(db, "users", uid, "notifications", notificationId), {
			read: true,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function markAllWorkerNotificationsRead(uid, notificationIds) {
	if (notificationIds.length === 0) return;
	const path = `users/${uid}/notifications`;
	const batch = writeBatch(db);
	for (const id of notificationIds.slice(0, 400)) batch.update(doc(db, "users", uid, "notifications", id), {
		read: true,
		updatedAt: serverTimestamp()
	});
	try {
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
function subscribeWorkerNotifications(uid, onData, onError) {
	const path = `users/${uid}/notifications`;
	const q = query(collection(db, "users", uid, "notifications"), where("uid", "==", uid));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function getTimestampMs(ts) {
	if (!ts) return 0;
	if (typeof ts === "object" && ts !== null && "toMillis" in ts) {
		const fn = ts.toMillis;
		if (typeof fn === "function") return fn.call(ts);
	}
	return 0;
}
function subscribeStaffRecord(uid, onData, onError) {
	const path = `admins/${uid}`;
	return onSnapshot(doc(db, "admins", uid), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
function subscribeAllStaffMembers(onData, onError) {
	const path = "admins";
	return onSnapshot(collection(db, path), (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
async function upsertStaffMember(params) {
	const cleanUid = sanitizeText(params.uid, 128).replace(/[^a-zA-Z0-9_-]/g, "");
	if (!cleanUid) throw new Error("Enter a valid Firebase User UID for the staff member.");
	const path = `admins/${cleanUid}`;
	const ref = doc(db, "admins", cleanUid);
	try {
		if ((await getDoc(ref)).exists()) await updateDoc(ref, {
			email: sanitizeText(params.email, 120).toLowerCase(),
			displayName: sanitizeText(params.displayName, 80) || "Staff Member",
			role: params.role,
			active: params.active,
			updatedAt: serverTimestamp()
		});
		else await setDoc(ref, {
			uid: cleanUid,
			email: sanitizeText(params.email, 120).toLowerCase(),
			displayName: sanitizeText(params.displayName, 80) || "Staff Member",
			role: params.role,
			active: params.active,
			addedBy: sanitizeText(params.addedBy, 120) || "admin",
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function removeStaffMember(uid) {
	const path = `admins/${uid}`;
	try {
		await deleteDoc(doc(db, "admins", uid));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
function subscribeAllUsersForAdmin(onData, onError) {
	const path = "users";
	return onSnapshot(collection(db, path), (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
async function fetchUserKycForAdmin(uid) {
	const path = `users/${uid}/private/kyc`;
	try {
		const snap = await getDoc(doc(db, "users", uid, "private", "kyc"));
		return snap.exists() ? snap.data() : null;
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, path);
	}
}
async function moderateUserRegistration(params) {
	const path = `users/${params.uid}`;
	const batch = writeBatch(db);
	batch.update(doc(db, "users", params.uid), {
		verificationStatus: params.decision,
		verificationNotes: sanitizeText(params.notes, 300),
		verifiedBy: sanitizeText(params.verifiedBy, 120) || "staff",
		verifiedAt: serverTimestamp(),
		updatedAt: serverTimestamp()
	});
	try {
		if (params.decision === "rejected" && params.suspendWorkerIfRejected) {
			const workerRef = doc(db, "workers", params.uid);
			if ((await getDoc(workerRef)).exists()) batch.update(workerRef, {
				isAvailable: false,
				updatedAt: serverTimestamp()
			});
		}
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function createDisputeReport(params) {
	const disputeId = generateSafeId("disp");
	const path = `disputes/${disputeId}`;
	try {
		await setDoc(doc(db, "disputes", disputeId), {
			id: disputeId,
			jobId: sanitizeText(params.jobId || "", 128),
			jobTitle: sanitizeText(params.jobTitle, 120) || "General Platform Report",
			reporterId: params.reporterId,
			reporterName: sanitizeText(params.reporterName || "Member", 80),
			reporterRole: params.reporterRole,
			reportedUserId: sanitizeText(params.reportedUserId || "", 128),
			reportedUserName: sanitizeText(params.reportedUserName || "", 80),
			category: params.category,
			description: sanitizeText(params.description, 800),
			status: "open",
			resolutionNote: "",
			resolvedBy: "",
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		return disputeId;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
function subscribeUserDisputes(uid, onData, onError) {
	const path = "disputes";
	const q = query(collection(db, path), where("reporterId", "==", uid));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeAllDisputesForAdmin(onData, onError) {
	const path = "disputes";
	return onSnapshot(collection(db, path), (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
async function updateDisputeModeration(params) {
	const path = `disputes/${params.disputeId}`;
	const batch = writeBatch(db);
	const disputeRef = doc(db, "disputes", params.disputeId);
	const updates = {
		status: params.status,
		resolutionNote: sanitizeText(params.resolutionNote, 500),
		resolvedBy: sanitizeText(params.resolvedBy, 120) || "staff",
		updatedAt: serverTimestamp()
	};
	if (params.status === "resolved" || params.status === "dismissed") updates.resolvedAt = serverTimestamp();
	batch.update(disputeRef, updates);
	try {
		if (params.pauseReportedWorkerId) {
			const workerRef = doc(db, "workers", params.pauseReportedWorkerId);
			if ((await getDoc(workerRef)).exists()) batch.update(workerRef, {
				isAvailable: false,
				updatedAt: serverTimestamp()
			});
		}
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function createContactMessage(params) {
	const check = validateContactMessageInput({
		senderName: params.senderName,
		senderEmail: params.senderEmail,
		senderPhone: params.senderPhone,
		category: params.category,
		subject: params.subject,
		message: params.message
	});
	if (!check.valid) throw new Error(check.error || "Please complete all required contact fields.");
	const messageId = generateSafeId("cmsg");
	const path = `contactMessages/${messageId}`;
	try {
		await setDoc(doc(db, "contactMessages", messageId), {
			id: messageId,
			senderUid: sanitizeText(params.senderUid || "", 128),
			senderName: check.sanitized.senderName,
			senderEmail: check.sanitized.senderEmail,
			senderPhone: check.sanitized.senderPhone,
			category: check.sanitized.category,
			subject: check.sanitized.subject,
			message: check.sanitized.message,
			status: "new",
			adminNote: "",
			handledBy: "",
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		return messageId;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
function subscribeAllContactMessagesForAdmin(onData, onError) {
	const path = "contactMessages";
	return onSnapshot(collection(db, path), (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
async function updateContactMessageStatus(params) {
	const path = `contactMessages/${params.messageId}`;
	const updates = {
		status: params.status,
		adminNote: sanitizeText(params.adminNote, 500),
		handledBy: sanitizeText(params.handledBy, 120) || "staff",
		updatedAt: serverTimestamp()
	};
	if (params.status === "resolved") updates.resolvedAt = serverTimestamp();
	try {
		await updateDoc(doc(db, "contactMessages", params.messageId), updates);
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function toggleFavoriteWorker(params) {
	const nextIds = toggleFavoriteWorkerId(params.currentFavoriteIds || [], params.workerId);
	const path = `users/${params.uid}`;
	try {
		await updateDoc(doc(db, "users", params.uid), {
			favoriteWorkerIds: nextIds,
			updatedAt: serverTimestamp()
		});
		return nextIds;
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function ensureUserReferralCode(params) {
	const cleanExisting = normalizeReferralCode(params.existingCode || "");
	if (cleanExisting.length >= 4) return cleanExisting;
	let candidate = generateReferralCode(params.uid, params.displayName);
	const path = `referralCodes/${candidate}`;
	try {
		const existingSnap = await getDoc(doc(db, "referralCodes", candidate));
		if (existingSnap.exists() && existingSnap.data()?.uid !== params.uid) {
			const salt = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 2).padEnd(2, "9");
			candidate = `${candidate.slice(0, 10)}${salt}`;
		}
		const batch = writeBatch(db);
		const codeRef = doc(db, "referralCodes", candidate);
		if (!(await getDoc(codeRef)).exists()) batch.set(codeRef, {
			code: candidate,
			uid: params.uid,
			displayName: sanitizeText(params.displayName || "Kaam Member", 80),
			createdAt: serverTimestamp()
		});
		batch.update(doc(db, "users", params.uid), {
			referralCode: candidate,
			updatedAt: serverTimestamp()
		});
		await batch.commit();
		return candidate;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function claimReferralReward(params) {
	const normalized = normalizeReferralCode(params.code);
	if (normalized.length < 4) throw new Error("Enter a valid Kaam referral code (at least 4 characters).");
	const codePath = `referralCodes/${normalized}`;
	try {
		const codeSnap = await getDoc(doc(db, "referralCodes", normalized));
		if (!codeSnap.exists()) throw new Error("Referral code not found. Please check the spelling and try again.");
		const codeData = codeSnap.data();
		const validation = validateReferralClaimInput({
			code: normalized,
			claimantUid: params.uid,
			referrerUid: codeData.uid,
			alreadyReferredBy: params.alreadyReferredBy
		});
		if (!validation.valid) throw new Error(validation.error || "Unable to apply this referral code.");
		const batch = writeBatch(db);
		batch.set(doc(db, "referrals", params.uid), {
			referredUid: params.uid,
			referredName: sanitizeText(params.displayName || "Kaam Member", 80),
			referrerUid: codeData.uid,
			code: normalized,
			bonusPkr: 200,
			status: "credited",
			createdAt: serverTimestamp()
		});
		batch.update(doc(db, "users", params.uid), {
			referredByCode: normalized,
			referralCreditPkr: (params.currentCreditPkr || 0) + 200,
			updatedAt: serverTimestamp()
		});
		await batch.commit();
		return {
			code: normalized,
			bonusPkr: 200
		};
	} catch (error) {
		if (error instanceof Error && !error.message.includes("Missing or insufficient permissions")) throw error;
		handleFirestoreError(error, OperationType.WRITE, codePath);
	}
}
function subscribeReferralsForReferrer(uid, onData, onError) {
	const path = "referrals";
	const q = query(collection(db, path), where("referrerUid", "==", uid));
	return onSnapshot(q, (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
function subscribeWorkerCredentials(uid, onData, onError) {
	const path = `users/${uid}/private/workerCredentials`;
	return onSnapshot(doc(db, "users", uid, "private", "workerCredentials"), (snapshot) => {
		onData(snapshot.exists() ? snapshot.data() : null);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
async function submitWorkerVerificationDocs(params) {
	const check = validateWorkerCredentialUpload(params.docs);
	if (!check.valid) throw new Error(check.error || "Please upload at least one valid certification or ID photo.");
	const path = `users/${params.uid}/private/workerCredentials`;
	const credRef = doc(db, "users", params.uid, "private", "workerCredentials");
	const workerRef = doc(db, "workers", params.uid);
	try {
		const [existingCred, existingWorker] = await Promise.all([getDoc(credRef), getDoc(workerRef)]);
		const batch = writeBatch(db);
		if (existingCred.exists()) batch.update(credRef, {
			docs: check.sanitizedDocs,
			status: "pending",
			reviewNote: "",
			reviewedBy: "",
			updatedAt: serverTimestamp()
		});
		else batch.set(credRef, {
			uid: params.uid,
			docs: check.sanitizedDocs,
			status: "pending",
			reviewNote: "",
			reviewedBy: "",
			submittedAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		if (existingWorker.exists()) batch.update(workerRef, {
			isVerified: false,
			verificationBadgeStatus: "pending",
			certificationTitle: check.primaryTitle,
			verificationDocCount: check.sanitizedDocs.length,
			verificationFeedback: "",
			updatedAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
function subscribeAllWorkersForAdmin(onData, onError) {
	const path = "workers";
	return onSnapshot(collection(db, path), (snapshot) => {
		const list = snapshot.docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.updatedAt) - getTimestampMs(a.updatedAt));
		onData(list);
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.LIST, path);
	});
}
async function fetchWorkerCredentialsForAdmin(uid) {
	const path = `users/${uid}/private/workerCredentials`;
	try {
		const snap = await getDoc(doc(db, "users", uid, "private", "workerCredentials"));
		return snap.exists() ? snap.data() : null;
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, path);
	}
}
async function moderateWorkerVerificationBadge(params) {
	const check = validateWorkerBadgeModeration(params.decision, params.note, params.certificationTitle);
	if (!check.valid) throw new Error(check.error || "Please provide valid verification review details.");
	const path = `workers/${params.uid}`;
	const workerRef = doc(db, "workers", params.uid);
	const credRef = doc(db, "users", params.uid, "private", "workerCredentials");
	try {
		const [workerSnap, credSnap] = await Promise.all([getDoc(workerRef), getDoc(credRef)]);
		const batch = writeBatch(db);
		const reviewer = sanitizeText(params.verifiedBy, 120) || "staff";
		if (workerSnap.exists()) {
			const workerUpdate = {
				isVerified: params.decision === "verified",
				verificationBadgeStatus: params.decision,
				verificationFeedback: check.sanitizedNote,
				verifiedBy: reviewer,
				verifiedAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			};
			if (check.sanitizedTitle) workerUpdate.certificationTitle = check.sanitizedTitle;
			batch.update(workerRef, workerUpdate);
		}
		if (credSnap.exists()) batch.update(credRef, {
			status: params.decision,
			reviewNote: check.sanitizedNote,
			reviewedBy: reviewer,
			updatedAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
function subscribeSiteTheme(onData, onError) {
	const path = "siteConfig/theme";
	return onSnapshot(doc(db, "siteConfig", "theme"), (snapshot) => {
		if (!snapshot.exists()) {
			onData(null);
			return;
		}
		const raw = snapshot.data();
		onData({
			occasionTheme: normalizeOccasionThemeId(raw.occasionTheme),
			customNote: typeof raw.customNote === "string" ? sanitizeThemeCustomNote(raw.customNote) : "",
			updatedBy: typeof raw.updatedBy === "string" ? raw.updatedBy : "",
			updatedAt: raw.updatedAt ?? null
		});
	}, (error) => {
		if (onError) onError(error);
		else handleFirestoreError(error, OperationType.GET, path);
	});
}
async function updateSiteOccasionTheme(params) {
	const path = "siteConfig/theme";
	try {
		await setDoc(doc(db, "siteConfig", "theme"), {
			occasionTheme: normalizeOccasionThemeId(params.occasionTheme),
			customNote: sanitizeThemeCustomNote(params.customNote || ""),
			updatedBy: sanitizeText(params.updatedBy || "staff", 120) || "staff",
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function fetchAvailableWorkersSnapshot() {
	const path = "workers";
	try {
		const q = query(collection(db, path), where("isAvailable", "==", true));
		return (await getDocs(q)).docs.map((d) => d.data());
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, path);
	}
}
async function fetchOpenJobsSnapshot() {
	const path = "jobs";
	try {
		const q = query(collection(db, path), where("status", "==", "open"));
		const list = (await getDocs(q)).docs.map((d) => d.data());
		list.sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
		return list;
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, path);
	}
}
export { acceptDirectJobRequest, acceptInboxCustomOfferAndStartJob, acceptWorkerOffer, boostOpenJobOfferPrice, cancelJobWithReason, claimReferralReward, completeJobWithPayment, confirmJobPaid, createContactMessage, createDisputeReport, createServiceJob, createWorkerNotification, declineInboxCustomOffer, declineWorkerOffer, ensureJobArrivalPin, ensureUserAccount, ensureUserReferralCode, fetchAvailableWorkersSnapshot, fetchJobContact, fetchOpenJobsSnapshot, fetchUserKycForAdmin, fetchWorkerCredentialsForAdmin, generateSafeId, getOrCreateConversation, getTimestampMs, markAllWorkerNotificationsRead, markWorkerNotificationRead, moderateUserRegistration, moderateWorkerVerificationBadge, removeStaffMember, saveJobPhotoVerification, saveJobPrivateContact, saveUserKycDocuments, saveUserSavedPlaces, saveUserTrustedContacts, saveWorkerFcmRegistration, sendInboxArrivalUpdate, sendInboxCustomOffer, sendInboxPhotoMessage, sendInboxTextMessage, sendInboxVoiceMessage, submitJobReview, submitOrUpdateWorkerOffer, submitWorkerVerificationDocs, subscribeAllContactMessagesForAdmin, subscribeAllDisputesForAdmin, subscribeAllStaffMembers, subscribeAllUsersForAdmin, subscribeAllWorkersForAdmin, subscribeAssignedWorkerJobs, subscribeAvailableWorkers, subscribeConversationMessages, subscribeCustomerJobs, subscribeJobArrivalPin, subscribeJobOffersForCustomer, subscribeMarketplaceWorkers, subscribeOpenJobs, subscribePublicReviews, subscribeReferralsForReferrer, subscribeSiteTheme, subscribeStaffRecord, subscribeUserConversations, subscribeUserDisputes, subscribeUserKycDocuments, subscribeWorkerCredentials, subscribeWorkerFcmRegistration, subscribeWorkerNotifications, subscribeWorkerOfferForJob, syncWorkerCompletionStats, toggleFavoriteWorker, toggleWorkerAvailability, updateContactMessageStatus, updateDisputeModeration, updateInboxVoiceTranscript, updateJobStatus, updateOpenJobOfferPrice, updateSiteOccasionTheme, updateUserAccount, updateWorkerLiveLocation, upsertStaffMember, upsertWorkerProfile, verifyArrivalPinAndStartJob, withdrawWorkerOffer };

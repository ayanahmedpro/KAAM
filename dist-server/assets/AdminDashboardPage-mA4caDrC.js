import { A as IdCard, C as Search, E as Palette, H as BadgeCheck, I as CircleCheck, L as CircleAlert, U as Award, _ as TriangleAlert, a as OccasionHeaderArtwork, g as UserCheck, k as Mail, l as OccasionMotifIcon, p as X, u as useTheme, x as ShieldCheck, y as Sparkles } from "../entry-server.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { n as Shield, r as Flag, t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-DcvVv_eQ.js";
import { t as Lock } from "./lock-DESDQBHZ.js";
import { t as RotateCcw } from "./rotate-ccw-ko8nddAw.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { t as UserPlus } from "./user-plus-CqoT8EtX.js";
import { t as Users } from "./users-CagxZTKc.js";
import { t as CircleX } from "./circle-x-C-4x5nMe.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { B as computeAdminQueueMetrics, Fn as validateCnicModerationDecision, Gn as validateWorkerBadgeModeration, Kt as getWorkerVerificationBadgeInfo, Nt as getEffectiveVerificationStatus, Xn as SERVICE_BY_ID, _ as WORKER_CREDENTIAL_TYPE_LABELS, ct as filterContactMessagesForAdmin, d as OCCASION_THEME_LIST, ft as filterRegistrationsForAdmin, i as CONTACT_CATEGORY_LABELS, lt as filterDisputesForAdmin, o as DISPUTE_CATEGORY_LABELS, xn as sanitizeThemeCustomNote } from "./kaamLogic-CZR4QLYr.js";
import { fetchUserKycForAdmin, fetchWorkerCredentialsForAdmin, moderateUserRegistration, moderateWorkerVerificationBadge, removeStaffMember, subscribeAllContactMessagesForAdmin, subscribeAllDisputesForAdmin, subscribeAllStaffMembers, subscribeAllUsersForAdmin, subscribeAllWorkersForAdmin, updateContactMessageStatus, updateDisputeModeration, upsertStaffMember } from "./firestoreService-Bi8PbcV-.js";
import { useEffect, useMemo, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
// src/pages/AdminDashboardPage.tsx
var _jsxFileName = "/app/applet/src/pages/AdminDashboardPage.tsx";
var STATUS_BADGE_MAP = {
	pending: "bg-amber-50 text-amber-900 border-amber-200",
	approved: "bg-teal-50 text-teal-800 border-teal-200",
	rejected: "bg-rose-50 text-rose-800 border-rose-200"
};
var DISPUTE_STATUS_BADGE = {
	open: "bg-rose-50 text-rose-800 border-rose-200",
	investigating: "bg-amber-50 text-amber-900 border-amber-200",
	resolved: "bg-teal-50 text-teal-800 border-teal-200",
	dismissed: "bg-slate-100 text-slate-700 border-slate-200"
};
var CONTACT_STATUS_BADGE = {
	new: "bg-rose-50 text-rose-800 border-rose-200",
	in_review: "bg-amber-50 text-amber-900 border-amber-200",
	resolved: "bg-teal-50 text-teal-800 border-teal-200"
};
function AdminDashboardPage({ navigate }) {
	const { user, authReady, isStaff, staffCheckReady } = useAuth();
	const { occasionTheme, themeDef, customNote, updatedBy, savingTheme, themeError, themeSuccess, setOccasionTheme } = useTheme();
	const [activeTab, setActiveTab] = useState("registrations");
	const [customBannerNoteDraft, setCustomBannerNoteDraft] = useState(customNote);
	const [users, setUsers] = useState([]);
	const [workers, setWorkers] = useState([]);
	const [disputes, setDisputes] = useState([]);
	const [contactMessages, setContactMessages] = useState([]);
	const [staffMembers, setStaffMembers] = useState([]);
	const [feedError, setFeedError] = useState("");
	const [regFilter, setRegFilter] = useState("pending");
	const [regSearch, setRegSearch] = useState("");
	const [expandedUserId, setExpandedUserId] = useState(null);
	const [kycCache, setKycCache] = useState({});
	const [loadingKycUid, setLoadingKycUid] = useState(null);
	const [moderationNotes, setModerationNotes] = useState({});
	const [suspendWorkerOnReject, setSuspendWorkerOnReject] = useState({});
	const [moderatingUid, setModeratingUid] = useState(null);
	const [regFeedback, setRegFeedback] = useState({});
	const [zoomImage, setZoomImage] = useState(null);
	const [badgeFilter, setBadgeFilter] = useState("pending");
	const [badgeSearch, setBadgeSearch] = useState("");
	const [expandedWorkerUid, setExpandedWorkerUid] = useState(null);
	const [workerCredsCache, setWorkerCredsCache] = useState({});
	const [loadingCredsUid, setLoadingCredsUid] = useState(null);
	const [badgeModerationNotes, setBadgeModerationNotes] = useState({});
	const [badgeTitleDrafts, setBadgeTitleDrafts] = useState({});
	const [moderatingBadgeUid, setModeratingBadgeUid] = useState(null);
	const [badgeFeedback, setBadgeFeedback] = useState({});
	const [disputeFilter, setDisputeFilter] = useState("active");
	const [disputeSearch, setDisputeSearch] = useState("");
	const [disputeStatusDraft, setDisputeStatusDraft] = useState({});
	const [disputeNoteDraft, setDisputeNoteDraft] = useState({});
	const [pauseWorkerOnDispute, setPauseWorkerOnDispute] = useState({});
	const [savingDisputeId, setSavingDisputeId] = useState(null);
	const [disputeFeedback, setDisputeFeedback] = useState({});
	const [contactFilter, setContactFilter] = useState("active");
	const [contactSearch, setContactSearch] = useState("");
	const [contactStatusDraft, setContactStatusDraft] = useState({});
	const [contactNoteDraft, setContactNoteDraft] = useState({});
	const [savingContactId, setSavingContactId] = useState(null);
	const [contactFeedback, setContactFeedback] = useState({});
	const [newStaffUid, setNewStaffUid] = useState("");
	const [newStaffEmail, setNewStaffEmail] = useState("");
	const [newStaffName, setNewStaffName] = useState("");
	const [newStaffRole, setNewStaffRole] = useState("moderator");
	const [savingStaff, setSavingStaff] = useState(false);
	const [staffError, setStaffError] = useState("");
	const [staffFeedback, setStaffFeedback] = useState("");
	useEffect(() => {
		setCustomBannerNoteDraft(customNote);
	}, [customNote]);
	useEffect(() => {
		if (!zoomImage) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setZoomImage(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [zoomImage]);
	const handleSelectOccasionTheme = async (themeId) => {
		const nextNote = themeId === "simple" ? "" : sanitizeThemeCustomNote(customBannerNoteDraft);
		await setOccasionTheme(themeId, { customNote: nextNote });
	};
	const handleSaveThemeCustomNote = async (e) => {
		e.preventDefault();
		await setOccasionTheme(occasionTheme, { customNote: sanitizeThemeCustomNote(customBannerNoteDraft) });
	};
	useEffect(() => {
		if (!authReady || !staffCheckReady || !user || !isStaff) {
			setUsers([]);
			setWorkers([]);
			setDisputes([]);
			setContactMessages([]);
			setStaffMembers([]);
			return;
		}
		setFeedError("");
		const unsubUsers = subscribeAllUsersForAdmin((list) => setUsers(list), (err) => setFeedError(err.message));
		const unsubWorkers = subscribeAllWorkersForAdmin((list) => setWorkers(list), (err) => setFeedError(err.message));
		const unsubDisputes = subscribeAllDisputesForAdmin((list) => setDisputes(list), (err) => setFeedError(err.message));
		const unsubContacts = subscribeAllContactMessagesForAdmin((list) => setContactMessages(list), (err) => setFeedError(err.message));
		const unsubStaff = subscribeAllStaffMembers((list) => setStaffMembers(list), (err) => setFeedError(err.message));
		return () => {
			unsubUsers();
			unsubWorkers();
			unsubDisputes();
			unsubContacts();
			unsubStaff();
		};
	}, [
		authReady,
		staffCheckReady,
		user,
		isStaff
	]);
	const metrics = useMemo(() => computeAdminQueueMetrics(users, disputes), [users, disputes]);
	const badgeQueueMetrics = useMemo(() => {
		let pending = 0;
		let verified = 0;
		let rejected = 0;
		let unverified = 0;
		for (const w of workers) {
			const info = getWorkerVerificationBadgeInfo(w);
			if (info.status === "pending") pending += 1;
			else if (info.status === "verified") verified += 1;
			else if (info.status === "rejected") rejected += 1;
			else unverified += 1;
		}
		return {
			pending,
			verified,
			rejected,
			unverified,
			total: workers.length
		};
	}, [workers]);
	const activeContactCount = useMemo(() => contactMessages.filter((m) => m.status === "new" || m.status === "in_review").length, [contactMessages]);
	const filteredUsers = useMemo(() => filterRegistrationsForAdmin(users, regFilter, regSearch), [
		users,
		regFilter,
		regSearch
	]);
	const filteredWorkersForBadges = useMemo(() => {
		const q = badgeSearch.trim().toLowerCase();
		return workers.filter((w) => {
			const info = getWorkerVerificationBadgeInfo(w);
			if (badgeFilter !== "all" && info.status !== badgeFilter) return false;
			if (!q) return true;
			return [
				w.displayName,
				w.workerTitle,
				w.city,
				w.area,
				w.uid,
				w.certificationTitle || "",
				SERVICE_BY_ID[w.primaryTrade]?.nameEn || ""
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		workers,
		badgeFilter,
		badgeSearch
	]);
	const filteredDisputes = useMemo(() => filterDisputesForAdmin(disputes, disputeFilter, disputeSearch), [
		disputes,
		disputeFilter,
		disputeSearch
	]);
	const filteredContactMessages = useMemo(() => filterContactMessagesForAdmin(contactMessages, contactFilter, contactSearch), [
		contactMessages,
		contactFilter,
		contactSearch
	]);
	const handleToggleInspectCnic = async (targetUser) => {
		if (expandedUserId === targetUser.uid) {
			setExpandedUserId(null);
			return;
		}
		setExpandedUserId(targetUser.uid);
		if (!(targetUser.uid in moderationNotes) && targetUser.verificationNotes) setModerationNotes((prev) => ({
			...prev,
			[targetUser.uid]: targetUser.verificationNotes || ""
		}));
		if (targetUser.uid in kycCache) return;
		setLoadingKycUid(targetUser.uid);
		try {
			const kycDoc = await fetchUserKycForAdmin(targetUser.uid);
			setKycCache((prev) => ({
				...prev,
				[targetUser.uid]: kycDoc
			}));
		} catch (err) {
			setRegFeedback((prev) => ({
				...prev,
				[targetUser.uid]: err instanceof Error ? err.message : "Unable to load CNIC documents."
			}));
		} finally {
			setLoadingKycUid(null);
		}
	};
	const handleModerateRegistration = async (targetUser, decision) => {
		if (!user?.email) return;
		const rawNote = moderationNotes[targetUser.uid] ?? "";
		const check = validateCnicModerationDecision(decision, rawNote);
		if (!check.valid) {
			setRegFeedback((prev) => ({
				...prev,
				[targetUser.uid]: check.error || "Enter moderation note."
			}));
			return;
		}
		setModeratingUid(targetUser.uid);
		setRegFeedback((prev) => ({
			...prev,
			[targetUser.uid]: ""
		}));
		try {
			await moderateUserRegistration({
				uid: targetUser.uid,
				decision,
				notes: check.sanitizedNote,
				verifiedBy: user.email,
				suspendWorkerIfRejected: decision === "rejected" && Boolean(suspendWorkerOnReject[targetUser.uid])
			});
			setRegFeedback((prev) => ({
				...prev,
				[targetUser.uid]: decision === "approved" ? "Registration & CNIC approved." : "Registration rejected and user notified."
			}));
		} catch (err) {
			setRegFeedback((prev) => ({
				...prev,
				[targetUser.uid]: err instanceof Error ? err.message : "Moderation update failed."
			}));
		} finally {
			setModeratingUid(null);
		}
	};
	const handleToggleInspectWorkerCreds = async (worker) => {
		if (expandedWorkerUid === worker.uid) {
			setExpandedWorkerUid(null);
			return;
		}
		setExpandedWorkerUid(worker.uid);
		if (!(worker.uid in badgeModerationNotes) && worker.verificationFeedback) setBadgeModerationNotes((prev) => ({
			...prev,
			[worker.uid]: worker.verificationFeedback || ""
		}));
		if (!(worker.uid in badgeTitleDrafts) && worker.certificationTitle) setBadgeTitleDrafts((prev) => ({
			...prev,
			[worker.uid]: worker.certificationTitle || ""
		}));
		if (worker.uid in workerCredsCache) return;
		setLoadingCredsUid(worker.uid);
		try {
			const creds = await fetchWorkerCredentialsForAdmin(worker.uid);
			setWorkerCredsCache((prev) => ({
				...prev,
				[worker.uid]: creds
			}));
			if (creds?.docs?.length && !badgeTitleDrafts[worker.uid] && !worker.certificationTitle) setBadgeTitleDrafts((prev) => ({
				...prev,
				[worker.uid]: creds.docs.map((d) => d.title).join(" · ").slice(0, 100)
			}));
		} catch (err) {
			setBadgeFeedback((prev) => ({
				...prev,
				[worker.uid]: err instanceof Error ? err.message : "Unable to load worker credential documents."
			}));
		} finally {
			setLoadingCredsUid(null);
		}
	};
	const handleModerateWorkerBadge = async (worker, decision) => {
		if (!user?.email) return;
		const rawNote = badgeModerationNotes[worker.uid] ?? "";
		const rawTitle = badgeTitleDrafts[worker.uid] ?? worker.certificationTitle ?? "";
		const check = validateWorkerBadgeModeration(decision, rawNote, rawTitle);
		if (!check.valid) {
			setBadgeFeedback((prev) => ({
				...prev,
				[worker.uid]: check.error || "Enter a moderation note."
			}));
			return;
		}
		setModeratingBadgeUid(worker.uid);
		setBadgeFeedback((prev) => ({
			...prev,
			[worker.uid]: ""
		}));
		try {
			await moderateWorkerVerificationBadge({
				uid: worker.uid,
				decision,
				note: check.sanitizedNote,
				certificationTitle: check.sanitizedTitle,
				verifiedBy: user.email
			});
			setBadgeFeedback((prev) => ({
				...prev,
				[worker.uid]: decision === "verified" ? "Verified Worker Badge granted and published." : "Verification rejected and feedback sent to worker."
			}));
		} catch (err) {
			setBadgeFeedback((prev) => ({
				...prev,
				[worker.uid]: err instanceof Error ? err.message : "Failed to update worker badge."
			}));
		} finally {
			setModeratingBadgeUid(null);
		}
	};
	const handleSaveDispute = async (dispute) => {
		if (!user?.email) return;
		const nextStatus = disputeStatusDraft[dispute.id] || dispute.status;
		const nextNote = disputeNoteDraft[dispute.id] ?? dispute.resolutionNote ?? "";
		const pauseId = pauseWorkerOnDispute[dispute.id] && dispute.reportedUserId ? dispute.reportedUserId : void 0;
		setSavingDisputeId(dispute.id);
		setDisputeFeedback((prev) => ({
			...prev,
			[dispute.id]: ""
		}));
		try {
			await updateDisputeModeration({
				disputeId: dispute.id,
				status: nextStatus,
				resolutionNote: nextNote,
				resolvedBy: user.email,
				pauseReportedWorkerId: pauseId
			});
			setDisputeFeedback((prev) => ({
				...prev,
				[dispute.id]: pauseId ? "Dispute updated and reported worker listing paused." : "Dispute status saved."
			}));
		} catch (err) {
			setDisputeFeedback((prev) => ({
				...prev,
				[dispute.id]: err instanceof Error ? err.message : "Unable to save dispute update."
			}));
		} finally {
			setSavingDisputeId(null);
		}
	};
	const handleSaveContactMessage = async (msg) => {
		if (!user?.email) return;
		const nextStatus = contactStatusDraft[msg.id] || msg.status;
		const nextNote = contactNoteDraft[msg.id] ?? msg.adminNote ?? "";
		setSavingContactId(msg.id);
		setContactFeedback((prev) => ({
			...prev,
			[msg.id]: ""
		}));
		try {
			await updateContactMessageStatus({
				messageId: msg.id,
				status: nextStatus,
				adminNote: nextNote,
				handledBy: user.email
			});
			setContactFeedback((prev) => ({
				...prev,
				[msg.id]: "Contact inquiry / complaint updated."
			}));
		} catch (err) {
			setContactFeedback((prev) => ({
				...prev,
				[msg.id]: err instanceof Error ? err.message : "Unable to save update."
			}));
		} finally {
			setSavingContactId(null);
		}
	};
	const handleAddStaff = async (e) => {
		e.preventDefault();
		if (!user?.email) return;
		setStaffError("");
		setStaffFeedback("");
		if (newStaffUid.trim().length < 6) {
			setStaffError("Enter the exact Firebase Auth User UID (visible on user registration cards).");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newStaffEmail.trim())) {
			setStaffError("Enter a valid verified email address for the staff member.");
			return;
		}
		if (newStaffName.trim().length < 2) {
			setStaffError("Enter staff member full name.");
			return;
		}
		setSavingStaff(true);
		try {
			await upsertStaffMember({
				uid: newStaffUid.trim(),
				email: newStaffEmail.trim(),
				displayName: newStaffName.trim(),
				role: newStaffRole,
				active: true,
				addedBy: user.email
			});
			setNewStaffUid("");
			setNewStaffEmail("");
			setNewStaffName("");
			setStaffFeedback("Authorized staff member saved.");
		} catch (err) {
			setStaffError(err instanceof Error ? err.message : "Failed to save staff member.");
		} finally {
			setSavingStaff(false);
		}
	};
	const handleToggleStaffActive = async (member) => {
		if (!user?.email) return;
		setStaffError("");
		try {
			await upsertStaffMember({
				uid: member.uid,
				email: member.email,
				displayName: member.displayName,
				role: member.role,
				active: !member.active,
				addedBy: member.addedBy || user.email
			});
		} catch (err) {
			setStaffError(err instanceof Error ? err.message : "Failed to update staff status.");
		}
	};
	const handleRemoveStaff = async (member) => {
		setStaffError("");
		try {
			await removeStaffMember(member.uid);
		} catch (err) {
			setStaffError(err instanceof Error ? err.message : "Failed to remove staff record.");
		}
	};
	if (!authReady || user && !staffCheckReady) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-16 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2",
			children: [/* @__PURE__ */ jsxDEV("h1", {
				className: "text-xl font-bold text-slate-900",
				children: "Admin Safety & CNIC Console"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 591,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-sm text-slate-600",
				children: "Checking verified staff permissions..."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 592,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 590,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 589,
		columnNumber: 7
	}, this);
	if (!user || !isStaff) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-16 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("section", {
			"data-testid": "admin-access-denied",
			className: "max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center mx-auto",
					children: /* @__PURE__ */ jsxDEV(Lock, { className: "w-6 h-6" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 606,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 605,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-rose-700",
							children: "Restricted Area"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 609,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "text-xl font-bold text-slate-900",
							children: "Verified Staff Access Required"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 612,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: ["The Kaam Admin Dashboard for CNIC identity verification and dispute moderation is strictly locked to verified platform staff accounts.", user && !user.emailVerified ? " Your email address is not verified yet." : user ? ` Signed in as ${user.email}, which does not have staff authorization.` : ""]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 615,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 608,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-center gap-3 pt-2",
					children: [!user && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/login"),
						className: "px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold",
						children: "Staff Sign In"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 627,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/"),
						className: "px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold",
						children: "Return Home"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 635,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 625,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 601,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 600,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "admin-dashboard-shell",
		"data-occasion": occasionTheme,
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto space-y-6",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "kaam-admin-header-card border rounded-2xl p-6 space-y-5",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-start gap-4",
							children: [occasionTheme !== "simple" && /* @__PURE__ */ jsxDEV(OccasionHeaderArtwork, { className: "hidden sm:flex mt-0.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 659,
								columnNumber: 46
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ jsxDEV("span", {
												className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800",
												children: [occasionTheme === "simple" ? /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 664,
													columnNumber: 23
												}, this) : /* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
													motif: themeDef.motif,
													className: "w-3.5 h-3.5"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 666,
													columnNumber: 23
												}, this), occasionTheme === "simple" ? "Verified Staff Console" : `${themeDef.nameEn} Edition · Staff Console`]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 662,
												columnNumber: 19
											}, this),
											occasionTheme !== "simple" && /* @__PURE__ */ jsxDEV("span", {
												className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-white",
												style: { backgroundColor: themeDef.secondaryHex },
												children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 677,
													columnNumber: 23
												}, this), themeDef.occasionDateEn]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 673,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "text-xs text-slate-500",
												children: ["Signed in as ", user.email]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 681,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 661,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("h1", {
										className: "text-2xl font-bold text-slate-900",
										children: themeDef.dashboardHeadingEn
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 683,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm text-slate-600",
										children: themeDef.dashboardSubtitleEn
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 686,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 660,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 658,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setActiveTab("registrations"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "registrations" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [
										/* @__PURE__ */ jsxDEV(IdCard, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 700,
											columnNumber: 17
										}, this),
										"Registrations (",
										metrics.pendingRegistrations,
										" pending)"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 691,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setActiveTab("worker_badges"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "worker_badges" ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [
										/* @__PURE__ */ jsxDEV(Award, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 712,
											columnNumber: 17
										}, this),
										"Worker Badges (",
										badgeQueueMetrics.pending,
										" pending)"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 703,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setActiveTab("disputes"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "disputes" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [
										/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 724,
											columnNumber: 17
										}, this),
										"Disputes (",
										metrics.openDisputes + metrics.investigatingDisputes,
										" active)"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 715,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setActiveTab("contact"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "contact" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [
										/* @__PURE__ */ jsxDEV(Mail, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 736,
											columnNumber: 17
										}, this),
										"Contact & Complaints (",
										activeContactCount,
										" new)"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 727,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									"data-testid": "admin-tab-themes",
									onClick: () => setActiveTab("themes"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "themes" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [/* @__PURE__ */ jsxDEV(Palette, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 749,
										columnNumber: 17
									}, this), "Festival Themes"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 739,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setActiveTab("staff"),
									className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${activeTab === "staff" ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
									children: [/* @__PURE__ */ jsxDEV(Users, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 761,
										columnNumber: 17
									}, this), "Staff Roster"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 752,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 690,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 657,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						"aria-label": "Quick website occasion theme selector",
						className: "pt-4 border-t border-slate-200/80 flex flex-col xl:flex-row xl:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2 text-xs font-semibold text-slate-700 shrink-0",
							children: [
								/* @__PURE__ */ jsxDEV(Palette, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 773,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("span", { children: "Website & Dashboard Occasion Theme:" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 774,
									columnNumber: 15
								}, this),
								savingTheme && /* @__PURE__ */ jsxDEV("span", {
									className: "text-[11px] font-medium text-teal-700",
									children: "Saving live..."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 776,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 772,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: OCCASION_THEME_LIST.map((item) => {
								const isSelected = occasionTheme === item.id;
								return /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									"data-testid": `quick-theme-btn-${item.id}`,
									"aria-pressed": isSelected,
									disabled: savingTheme,
									onClick: () => void handleSelectOccasionTheme(item.id),
									className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap disabled:opacity-60 ${isSelected ? "bg-teal-700 text-white border-teal-700 shadow-xs" : "bg-white text-slate-800 border-slate-300 hover:border-teal-700"}`,
									children: [
										/* @__PURE__ */ jsxDEV("span", {
											"aria-hidden": "true",
											className: "w-2.5 h-2.5 rounded-full border border-white/60 shrink-0",
											style: { backgroundColor: item.primaryHex }
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 797,
											columnNumber: 21
										}, this),
										item.motif !== "none" && /* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
											motif: item.motif,
											className: "w-3.5 h-3.5 shrink-0"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 803,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("span", { children: item.nameEn }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 805,
											columnNumber: 21
										}, this)
									]
								}, item.id, true, {
									fileName: _jsxFileName,
									lineNumber: 784,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 780,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 768,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 656,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Pending CNIC Review"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 817,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5",
								children: metrics.pendingRegistrations
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 818,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 816,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV(IdCard, { className: "w-5 h-5 text-amber-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 822,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 815,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Approved Accounts"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 826,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5",
								children: metrics.approvedRegistrations
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 827,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 825,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV(UserCheck, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 831,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 824,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Active Disputes"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 835,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-2xl font-bold font-mono-tabular text-rose-700 mt-0.5",
								children: metrics.openDisputes + metrics.investigatingDisputes
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 836,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 834,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-5 h-5 text-rose-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 840,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 833,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "kaam-kpi-card border rounded-2xl p-5 flex items-center justify-between",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Contact & Complaints"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 844,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5",
								children: activeContactCount
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 845,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 843,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV(Mail, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 849,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 842,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 814,
					columnNumber: 9
				}, this),
				feedError && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					className: "p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2",
					children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-4 h-4 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 858,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", { children: feedError }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 859,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 854,
					columnNumber: 11
				}, this),
				activeTab === "registrations" && /* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-lg font-bold text-slate-900",
								children: "User Registrations & CNIC Identity Queue"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 868,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Inspect private CNIC front/back images and approve or reject new registrations."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 871,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 867,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
								children: [
									{
										id: "pending",
										label: `Pending (${metrics.pendingRegistrations})`
									},
									{
										id: "all",
										label: `All (${metrics.totalUsers})`
									},
									{
										id: "approved",
										label: `Approved (${metrics.approvedRegistrations})`
									},
									{
										id: "rejected",
										label: `Rejected (${metrics.rejectedRegistrations})`
									}
								].map((item) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setRegFilter(item.id),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${regFilter === item.id ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: item.label
								}, item.id, false, {
									fileName: _jsxFileName,
									lineNumber: 885,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 876,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 866,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "relative flex items-center",
							children: [
								/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 902,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									type: "search",
									"aria-label": "Search user registrations by name, email, phone, or area",
									value: regSearch,
									onChange: (e) => setRegSearch(e.target.value),
									placeholder: "Search registrations by name, email, phone, neighborhood, or UID...",
									className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 903,
									columnNumber: 15
								}, this),
								regSearch.trim() && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setRegSearch(""),
									className: "absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg",
									children: "Clear"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 912,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 901,
							columnNumber: 13
						}, this),
						filteredUsers.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "py-10 text-center text-sm text-slate-600",
							children: "No user registrations match this filter."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 923,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4",
							children: filteredUsers.map((account) => {
								const status = getEffectiveVerificationStatus(account);
								const isExpanded = expandedUserId === account.uid;
								const kycDoc = kycCache[account.uid];
								const isLoadingKyc = loadingKycUid === account.uid;
								const feedback = regFeedback[account.uid];
								return /* @__PURE__ */ jsxDEV("article", {
									className: "border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ jsxDEV("h3", {
															className: "text-base font-bold text-slate-900",
															children: account.displayName
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 943,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: `px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${STATUS_BADGE_MAP[status]}`,
															children: status
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 946,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 capitalize",
															children: account.accountType
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 951,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: `px-2 py-0.5 rounded-md text-[11px] font-semibold border ${account.cnicSubmitted ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-amber-50 border-amber-200 text-amber-800"}`,
															children: account.cnicSubmitted ? "CNIC Uploaded" : "Missing CNIC"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 954,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 942,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-600",
													children: [
														account.email,
														" · ",
														account.phone || "No phone",
														" ·",
														" ",
														account.defaultArea || "No neighborhood"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 964,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] font-mono-tabular text-slate-500",
													children: [
														"UID: ",
														account.uid,
														account.verifiedBy ? ` · Reviewed by ${account.verifiedBy}` : ""
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 968,
													columnNumber: 27
												}, this),
												account.verificationNotes && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1",
													children: ["Staff Note: ", account.verificationNotes]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 973,
													columnNumber: 29
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 941,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => void handleToggleInspectCnic(account),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800",
												children: [/* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 985,
													columnNumber: 29
												}, this), isExpanded ? "Hide CNIC & Actions" : "Inspect CNIC & Review"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 980,
												columnNumber: 27
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 979,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 940,
										columnNumber: 23
									}, this), isExpanded && /* @__PURE__ */ jsxDEV("div", {
										className: "bg-white border border-slate-200 rounded-xl p-4 space-y-4",
										children: [isLoadingKyc ? /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600 py-4",
											children: "Loading encrypted CNIC front & back photos..."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 994,
											columnNumber: 29
										}, this) : kycDoc ? /* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "block text-xs font-semibold text-slate-700",
													children: "CNIC Front (click to enlarge)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1e3,
													columnNumber: 33
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setZoomImage({
														src: kycDoc.cnicFrontDataUrl,
														label: `${account.displayName} — CNIC Front`
													}),
													className: "block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none",
													children: /* @__PURE__ */ jsxDEV("img", {
														src: kycDoc.cnicFrontDataUrl,
														alt: `${account.displayName} CNIC Front`,
														loading: "lazy",
														decoding: "async",
														className: "w-full h-44 object-contain bg-slate-50"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1013,
														columnNumber: 35
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1003,
													columnNumber: 33
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 999,
												columnNumber: 31
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "block text-xs font-semibold text-slate-700",
													children: "CNIC Back (click to enlarge)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1024,
													columnNumber: 33
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setZoomImage({
														src: kycDoc.cnicBackDataUrl,
														label: `${account.displayName} — CNIC Back`
													}),
													className: "block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none",
													children: /* @__PURE__ */ jsxDEV("img", {
														src: kycDoc.cnicBackDataUrl,
														alt: `${account.displayName} CNIC Back`,
														loading: "lazy",
														decoding: "async",
														className: "w-full h-44 object-contain bg-slate-50"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1037,
														columnNumber: 35
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1027,
													columnNumber: 33
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1023,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 998,
											columnNumber: 29
										}, this) : /* @__PURE__ */ jsxDEV("div", {
											className: "p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1049,
												columnNumber: 31
											}, this), /* @__PURE__ */ jsxDEV("span", { children: "This user has not uploaded CNIC Front & Back photos yet." }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1050,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1048,
											columnNumber: 29
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-3 pt-2 border-t border-slate-200",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ jsxDEV("label", {
														htmlFor: `mod-note-${account.uid}`,
														className: "block text-xs font-semibold text-slate-700",
														children: "Staff Review Note (required when rejecting)"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1058,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("input", {
														id: `mod-note-${account.uid}`,
														maxLength: 300,
														value: moderationNotes[account.uid] ?? "",
														onChange: (e) => setModerationNotes((prev) => ({
															...prev,
															[account.uid]: e.target.value
														})),
														placeholder: "e.g. Blurry CNIC back photo — please re-upload clear image",
														className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1064,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1057,
													columnNumber: 29
												}, this),
												account.accountType !== "customer" && /* @__PURE__ */ jsxDEV("label", {
													className: "flex items-center gap-2 text-xs text-slate-700 cursor-pointer",
													children: [/* @__PURE__ */ jsxDEV("input", {
														type: "checkbox",
														checked: Boolean(suspendWorkerOnReject[account.uid]),
														onChange: (e) => setSuspendWorkerOnReject((prev) => ({
															...prev,
															[account.uid]: e.target.checked
														})),
														className: "h-4 w-4 rounded border-slate-300 text-rose-700"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1081,
														columnNumber: 33
													}, this), "Also mark worker profile offline when rejecting"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1080,
													columnNumber: 31
												}, this),
												feedback && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2",
													children: feedback
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1097,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2.5",
													children: [/* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: moderatingUid === account.uid,
														onClick: () => void handleModerateRegistration(account, "approved"),
														className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
														children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1109,
															columnNumber: 33
														}, this), "Approve Registration"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1103,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: moderatingUid === account.uid,
														onClick: () => void handleModerateRegistration(account, "rejected"),
														className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60",
														children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1118,
															columnNumber: 33
														}, this), "Reject Registration"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1112,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1102,
													columnNumber: 29
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1056,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 992,
										columnNumber: 25
									}, this)]
								}, account.uid, true, {
									fileName: _jsxFileName,
									lineNumber: 936,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 927,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 865,
					columnNumber: 11
				}, this),
				activeTab === "worker_badges" && /* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-lg font-bold text-slate-900",
								children: "Worker Verification Badges & Trade Credentials"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1138,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Inspect worker-uploaded diplomas, trade licenses, and IDs to grant or revoke the public Verified badge."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1141,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1137,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
								children: [
									{
										id: "pending",
										label: `Pending (${badgeQueueMetrics.pending})`
									},
									{
										id: "verified",
										label: `Verified (${badgeQueueMetrics.verified})`
									},
									{
										id: "rejected",
										label: `Rejected (${badgeQueueMetrics.rejected})`
									},
									{
										id: "all",
										label: `All Workers (${badgeQueueMetrics.total})`
									}
								].map((item) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setBadgeFilter(item.id),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${badgeFilter === item.id ? "bg-white text-emerald-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: item.label
								}, item.id, false, {
									fileName: _jsxFileName,
									lineNumber: 1156,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1147,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1136,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "relative flex items-center",
							children: [
								/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1173,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									type: "search",
									"aria-label": "Search workers by name, trade, certification, city, or UID",
									value: badgeSearch,
									onChange: (e) => setBadgeSearch(e.target.value),
									placeholder: "Search workers by name, trade, city, certification title, or UID...",
									className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1174,
									columnNumber: 15
								}, this),
								badgeSearch.trim() && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setBadgeSearch(""),
									className: "absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg",
									children: "Clear"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1183,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1172,
							columnNumber: 13
						}, this),
						filteredWorkersForBadges.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "py-10 text-center text-sm text-slate-600",
							children: "No worker badge submissions match this filter."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1194,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4",
							children: filteredWorkersForBadges.map((worker) => {
								const badgeInfo = getWorkerVerificationBadgeInfo(worker);
								const isExpanded = expandedWorkerUid === worker.uid;
								const credsDoc = workerCredsCache[worker.uid];
								const isLoadingCreds = loadingCredsUid === worker.uid;
								const feedback = badgeFeedback[worker.uid];
								return /* @__PURE__ */ jsxDEV("article", {
									className: "border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ jsxDEV("h3", {
															className: "text-base font-bold text-slate-900",
															children: worker.displayName
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1214,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
															worker,
															size: "sm",
															showNonVerifiedStatus: true
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1217,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700",
															children: SERVICE_BY_ID[worker.primaryTrade]?.nameEn || worker.primaryTrade
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1222,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1213,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-600",
													children: [
														worker.workerTitle || "Skilled Worker",
														" · ",
														worker.area,
														", ",
														worker.city,
														" ",
														"· ",
														worker.experienceYears,
														" yrs exp"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1226,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] font-mono-tabular text-slate-500",
													children: [
														"UID: ",
														worker.uid,
														worker.verifiedBy ? ` · Reviewed by ${worker.verifiedBy}` : "",
														worker.certificationTitle ? ` · Credentials: ${worker.certificationTitle}` : ""
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1230,
													columnNumber: 27
												}, this),
												worker.verificationFeedback && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1",
													children: ["Review Note: ", worker.verificationFeedback]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1238,
													columnNumber: 29
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1212,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => void handleToggleInspectWorkerCreds(worker),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800",
												children: [/* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1250,
													columnNumber: 29
												}, this), isExpanded ? "Hide Credentials" : `Inspect Credentials (${badgeInfo.docCount || "Docs"})`]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1245,
												columnNumber: 27
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1244,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1211,
										columnNumber: 23
									}, this), isExpanded && /* @__PURE__ */ jsxDEV("div", {
										className: "bg-white border border-slate-200 rounded-xl p-4 space-y-4",
										children: [isLoadingCreds ? /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600 py-4",
											children: "Loading encrypted worker credential photos..."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1261,
											columnNumber: 29
										}, this) : credsDoc && credsDoc.docs.length > 0 ? /* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 md:grid-cols-3 gap-4",
											children: credsDoc.docs.map((item) => /* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ jsxDEV("div", { children: [
													/* @__PURE__ */ jsxDEV("span", {
														className: "block text-[10px] font-bold uppercase tracking-wide text-teal-800",
														children: WORKER_CREDENTIAL_TYPE_LABELS[item.docType] || item.docType
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1269,
														columnNumber: 37
													}, this),
													/* @__PURE__ */ jsxDEV("span", {
														className: "block text-xs font-bold text-slate-900",
														children: item.title
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1272,
														columnNumber: 37
													}, this),
													item.issuer ? /* @__PURE__ */ jsxDEV("span", {
														className: "block text-[11px] text-slate-500",
														children: ["Issuer: ", item.issuer]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1276,
														columnNumber: 39
													}, this) : null
												] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1268,
													columnNumber: 35
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setZoomImage({
														src: item.imageDataUrl,
														label: `${worker.displayName} — ${item.title}`
													}),
													className: "block w-full rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 focus:outline-none",
													children: /* @__PURE__ */ jsxDEV("img", {
														src: item.imageDataUrl,
														alt: item.title,
														loading: "lazy",
														decoding: "async",
														className: "w-full h-40 object-contain bg-slate-50"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1291,
														columnNumber: 37
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1281,
													columnNumber: 35
												}, this)]
											}, item.id, true, {
												fileName: _jsxFileName,
												lineNumber: 1267,
												columnNumber: 33
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1265,
											columnNumber: 29
										}, this) : /* @__PURE__ */ jsxDEV("div", {
											className: "p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-4 h-4 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1304,
												columnNumber: 31
											}, this), /* @__PURE__ */ jsxDEV("span", { children: "This worker has not uploaded certifications or ID documents yet." }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1305,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1303,
											columnNumber: 29
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-3 pt-2 border-t border-slate-200",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "grid grid-cols-1 md:grid-cols-2 gap-3",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `badge-title-${worker.uid}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Public Verified Credential Summary"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1314,
															columnNumber: 33
														}, this), /* @__PURE__ */ jsxDEV("input", {
															id: `badge-title-${worker.uid}`,
															maxLength: 100,
															value: badgeTitleDrafts[worker.uid] ?? worker.certificationTitle ?? "",
															onChange: (e) => setBadgeTitleDrafts((prev) => ({
																...prev,
																[worker.uid]: e.target.value
															})),
															placeholder: "e.g. TEVTA Electrical Diploma & CNIC Verified",
															className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1320,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1313,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `badge-note-${worker.uid}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Staff Review Note (required when rejecting)"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1338,
															columnNumber: 33
														}, this), /* @__PURE__ */ jsxDEV("input", {
															id: `badge-note-${worker.uid}`,
															maxLength: 300,
															value: badgeModerationNotes[worker.uid] ?? "",
															onChange: (e) => setBadgeModerationNotes((prev) => ({
																...prev,
																[worker.uid]: e.target.value
															})),
															placeholder: "e.g. Certificate photo unclear or expired — please re-upload",
															className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1344,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1337,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1312,
													columnNumber: 29
												}, this),
												feedback && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2",
													children: feedback
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1361,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2.5",
													children: [/* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: moderatingBadgeUid === worker.uid,
														onClick: () => void handleModerateWorkerBadge(worker, "verified"),
														className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-60",
														children: [/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1373,
															columnNumber: 33
														}, this), "Approve & Grant Verified Badge"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1367,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: moderatingBadgeUid === worker.uid,
														onClick: () => void handleModerateWorkerBadge(worker, "rejected"),
														className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60",
														children: [/* @__PURE__ */ jsxDEV(CircleX, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1382,
															columnNumber: 33
														}, this), "Reject / Revoke Badge"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1376,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1366,
													columnNumber: 29
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1311,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1259,
										columnNumber: 25
									}, this)]
								}, worker.uid, true, {
									fileName: _jsxFileName,
									lineNumber: 1207,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1198,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1135,
					columnNumber: 11
				}, this),
				activeTab === "disputes" && /* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-lg font-bold text-slate-900",
								children: "Reported Disputes & Safety Incidents"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1402,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Investigate reported bookings, record resolution notes, and pause unsafe worker listings when needed."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1405,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1401,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
								children: [
									{
										id: "active",
										label: `Active (${metrics.openDisputes + metrics.investigatingDisputes})`
									},
									{
										id: "all",
										label: `All (${disputes.length})`
									},
									{
										id: "resolved",
										label: "Resolved"
									},
									{
										id: "dismissed",
										label: "Dismissed"
									}
								].map((item) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setDisputeFilter(item.id),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${disputeFilter === item.id ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: item.label
								}, item.id, false, {
									fileName: _jsxFileName,
									lineNumber: 1423,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1411,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1400,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "relative flex items-center",
							children: [
								/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1440,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									type: "search",
									"aria-label": "Search disputes by job title, party name, category, or description",
									value: disputeSearch,
									onChange: (e) => setDisputeSearch(e.target.value),
									placeholder: "Search disputes by job title, reporter, reported party, or keyword...",
									className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1441,
									columnNumber: 15
								}, this),
								disputeSearch.trim() && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setDisputeSearch(""),
									className: "absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg",
									children: "Clear"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1450,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1439,
							columnNumber: 13
						}, this),
						filteredDisputes.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "py-10 text-center text-sm text-slate-600",
							children: "No reported disputes match this filter."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1461,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4",
							children: filteredDisputes.map((dispute) => {
								const currentDraftStatus = disputeStatusDraft[dispute.id] || dispute.status;
								const currentDraftNote = disputeNoteDraft[dispute.id] ?? dispute.resolutionNote ?? "";
								const feedback = disputeFeedback[dispute.id];
								return /* @__PURE__ */ jsxDEV("article", {
									className: "border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-start justify-between gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [
													/* @__PURE__ */ jsxDEV("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															/* @__PURE__ */ jsxDEV("span", {
																className: `px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${DISPUTE_STATUS_BADGE[dispute.status]}`,
																children: dispute.status
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1480,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ jsxDEV("span", {
																className: "px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-800",
																children: DISPUTE_CATEGORY_LABELS[dispute.category] || dispute.category
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1485,
																columnNumber: 29
															}, this),
															dispute.jobId && /* @__PURE__ */ jsxDEV("span", {
																className: "text-[11px] font-mono-tabular text-slate-500",
																children: ["Job: ", dispute.jobId]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1489,
																columnNumber: 31
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1479,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("h3", {
														className: "text-base font-bold text-slate-900",
														children: dispute.jobTitle
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1494,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("p", {
														className: "text-xs text-slate-600",
														children: [
															"Reported by ",
															/* @__PURE__ */ jsxDEV("span", {
																className: "font-semibold",
																children: dispute.reporterName
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1496,
																columnNumber: 41
															}, this),
															" ",
															"(",
															dispute.reporterRole,
															")",
															dispute.reportedUserName ? ` against ${dispute.reportedUserName}` : ""
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1495,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1478,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-[11px] font-mono-tabular text-slate-500",
												children: dispute.id
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1503,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1477,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5 leading-relaxed",
											children: dispute.description
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1508,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "bg-white border border-slate-200 rounded-xl p-4 space-y-3",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "grid grid-cols-1 md:grid-cols-3 gap-3",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `disp-status-${dispute.id}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Dispute Status"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1515,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("select", {
															id: `disp-status-${dispute.id}`,
															value: currentDraftStatus,
															onChange: (e) => setDisputeStatusDraft((prev) => ({
																...prev,
																[dispute.id]: e.target.value
															})),
															className: "w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
															children: [
																/* @__PURE__ */ jsxDEV("option", {
																	value: "open",
																	children: "Open"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1532,
																	columnNumber: 31
																}, this),
																/* @__PURE__ */ jsxDEV("option", {
																	value: "investigating",
																	children: "Investigating"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1533,
																	columnNumber: 31
																}, this),
																/* @__PURE__ */ jsxDEV("option", {
																	value: "resolved",
																	children: "Resolved"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1534,
																	columnNumber: 31
																}, this),
																/* @__PURE__ */ jsxDEV("option", {
																	value: "dismissed",
																	children: "Dismissed"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1535,
																	columnNumber: 31
																}, this)
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1521,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1514,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV("div", {
														className: "md:col-span-2 space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `disp-note-${dispute.id}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Staff Resolution Note"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1540,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("input", {
															id: `disp-note-${dispute.id}`,
															maxLength: 500,
															value: currentDraftNote,
															onChange: (e) => setDisputeNoteDraft((prev) => ({
																...prev,
																[dispute.id]: e.target.value
															})),
															placeholder: "Record mediation outcome, fee refund guidance, or safety warning...",
															className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1546,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1539,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1513,
													columnNumber: 25
												}, this),
												dispute.reportedUserId && /* @__PURE__ */ jsxDEV("label", {
													className: "flex items-center gap-2 text-xs text-slate-700 cursor-pointer",
													children: [
														/* @__PURE__ */ jsxDEV("input", {
															type: "checkbox",
															checked: Boolean(pauseWorkerOnDispute[dispute.id]),
															onChange: (e) => setPauseWorkerOnDispute((prev) => ({
																...prev,
																[dispute.id]: e.target.checked
															})),
															className: "h-4 w-4 rounded border-slate-300 text-rose-700"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1564,
															columnNumber: 29
														}, this),
														"Pause reported worker's public availability (",
														dispute.reportedUserName || dispute.reportedUserId,
														")"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1563,
													columnNumber: 27
												}, this),
												feedback && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2",
													children: feedback
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1580,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxDEV("span", {
														className: "text-[11px] text-slate-500",
														children: dispute.resolvedBy ? `Last updated by ${dispute.resolvedBy}` : "Pending triage"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1586,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: savingDisputeId === dispute.id,
														onClick: () => void handleSaveDispute(dispute),
														className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
														children: savingDisputeId === dispute.id ? "Saving..." : "Save Dispute Update"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1589,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1585,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1512,
											columnNumber: 23
										}, this)
									]
								}, dispute.id, true, {
									fileName: _jsxFileName,
									lineNumber: 1473,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1465,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1399,
					columnNumber: 11
				}, this),
				activeTab === "contact" && /* @__PURE__ */ jsxDEV("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-lg font-bold text-slate-900",
								children: "Contact Us Inbox & User Complaints"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1612,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500",
								children: "Messages, feedback, and complaints submitted via the Contact Us page arrive here for verified staff review."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1615,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1611,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex flex-wrap p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
								children: [
									{
										id: "active",
										label: `Active (${activeContactCount})`
									},
									{
										id: "all",
										label: `All (${contactMessages.length})`
									},
									{
										id: "new",
										label: "New"
									},
									{
										id: "in_review",
										label: "In Review"
									},
									{
										id: "resolved",
										label: "Resolved"
									}
								].map((item) => /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setContactFilter(item.id),
									className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${contactFilter === item.id ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: item.label
								}, item.id, false, {
									fileName: _jsxFileName,
									lineNumber: 1631,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1621,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1610,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "relative flex items-center",
							children: [
								/* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1648,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("input", {
									type: "search",
									"aria-label": "Search contact messages and complaints",
									value: contactSearch,
									onChange: (e) => setContactSearch(e.target.value),
									placeholder: "Search by sender name, email, phone, subject, or complaint text...",
									className: "w-full pl-10 pr-20 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1649,
									columnNumber: 15
								}, this),
								contactSearch.trim() && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => setContactSearch(""),
									className: "absolute right-2.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg",
									children: "Clear"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1658,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1647,
							columnNumber: 13
						}, this),
						filteredContactMessages.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "py-10 text-center text-sm text-slate-600",
							children: "No contact inquiries or complaints match this filter."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1669,
							columnNumber: 15
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-4",
							children: filteredContactMessages.map((msg) => {
								const currentStatus = contactStatusDraft[msg.id] || msg.status;
								const currentNote = contactNoteDraft[msg.id] ?? msg.adminNote ?? "";
								const feedback = contactFeedback[msg.id];
								return /* @__PURE__ */ jsxDEV("article", {
									className: "border border-slate-200 rounded-2xl p-5 bg-[#FAFAF9] space-y-4",
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-start justify-between gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [
													/* @__PURE__ */ jsxDEV("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [/* @__PURE__ */ jsxDEV("span", {
															className: `px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border capitalize ${CONTACT_STATUS_BADGE[msg.status]}`,
															children: msg.status.replace("_", " ")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1687,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-800",
															children: CONTACT_CATEGORY_LABELS[msg.category] || msg.category
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1692,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1686,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("h3", {
														className: "text-base font-bold text-slate-900",
														children: msg.subject
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1696,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ jsxDEV("p", {
														className: "text-xs text-slate-600",
														children: [
															"From ",
															/* @__PURE__ */ jsxDEV("span", {
																className: "font-semibold",
																children: msg.senderName
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1698,
																columnNumber: 34
															}, this),
															" ·",
															" ",
															msg.senderEmail,
															msg.senderPhone ? ` · ${msg.senderPhone}` : "",
															msg.senderUid ? ` · UID: ${msg.senderUid}` : " · Public Visitor"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1697,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1685,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("span", {
												className: "text-[11px] font-mono-tabular text-slate-500",
												children: msg.id
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1704,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1684,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5 leading-relaxed whitespace-pre-line",
											children: msg.message
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1709,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ jsxDEV("div", {
											className: "bg-white border border-slate-200 rounded-xl p-4 space-y-3",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "grid grid-cols-1 md:grid-cols-3 gap-3",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `contact-status-${msg.id}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Ticket Status"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1716,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("select", {
															id: `contact-status-${msg.id}`,
															value: currentStatus,
															onChange: (e) => setContactStatusDraft((prev) => ({
																...prev,
																[msg.id]: e.target.value
															})),
															className: "w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
															children: [
																/* @__PURE__ */ jsxDEV("option", {
																	value: "new",
																	children: "New"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1733,
																	columnNumber: 31
																}, this),
																/* @__PURE__ */ jsxDEV("option", {
																	value: "in_review",
																	children: "In Review"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1734,
																	columnNumber: 31
																}, this),
																/* @__PURE__ */ jsxDEV("option", {
																	value: "resolved",
																	children: "Resolved"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1735,
																	columnNumber: 31
																}, this)
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1722,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1715,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV("div", {
														className: "md:col-span-2 space-y-1",
														children: [/* @__PURE__ */ jsxDEV("label", {
															htmlFor: `contact-note-${msg.id}`,
															className: "block text-xs font-semibold text-slate-700",
															children: "Admin Response / Action Note"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1740,
															columnNumber: 29
														}, this), /* @__PURE__ */ jsxDEV("input", {
															id: `contact-note-${msg.id}`,
															maxLength: 500,
															value: currentNote,
															onChange: (e) => setContactNoteDraft((prev) => ({
																...prev,
																[msg.id]: e.target.value
															})),
															placeholder: "Record follow-up notes, outreach summary, or complaint resolution...",
															className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1746,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1739,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1714,
													columnNumber: 25
												}, this),
												feedback && /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2",
													children: feedback
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1763,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxDEV("span", {
														className: "text-[11px] text-slate-500",
														children: msg.handledBy ? `Last updated by ${msg.handledBy}` : "Awaiting staff response"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1769,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														disabled: savingContactId === msg.id,
														onClick: () => void handleSaveContactMessage(msg),
														className: "px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
														children: savingContactId === msg.id ? "Saving..." : "Save Message Update"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1772,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1768,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1713,
											columnNumber: 23
										}, this)
									]
								}, msg.id, true, {
									fileName: _jsxFileName,
									lineNumber: 1680,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1673,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1609,
					columnNumber: 11
				}, this),
				activeTab === "staff" && /* @__PURE__ */ jsxDEV("section", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 border-b border-slate-200 pb-3",
								children: [/* @__PURE__ */ jsxDEV(UserPlus, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1795,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("h2", {
									className: "text-base font-bold text-slate-900",
									children: "Authorize Staff Member"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1796,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1794,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600 leading-relaxed",
								children: "Copy a verified user's Firebase UID from the Registrations tab to grant them Admin Dashboard access."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1798,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("form", {
								onSubmit: handleAddStaff,
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "staff-uid",
											className: "block text-xs font-semibold text-slate-700",
											children: "Firebase User UID *"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1805,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("input", {
											id: "staff-uid",
											value: newStaffUid,
											onChange: (e) => setNewStaffUid(e.target.value),
											placeholder: "e.g. a8fB9c2...",
											className: "w-full px-3.5 py-2 text-sm font-mono-tabular bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1808,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1804,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ jsxDEV("label", {
											htmlFor: "staff-email",
											className: "block text-xs font-semibold text-slate-700",
											children: "Verified Email *"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1817,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("input", {
											id: "staff-email",
											type: "email",
											value: newStaffEmail,
											onChange: (e) => setNewStaffEmail(e.target.value),
											placeholder: "moderator@kaam.pk",
											className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1820,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1816,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ jsxDEV("label", {
												htmlFor: "staff-name",
												className: "block text-xs font-semibold text-slate-700",
												children: "Full Name *"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1831,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("input", {
												id: "staff-name",
												value: newStaffName,
												onChange: (e) => setNewStaffName(e.target.value),
												placeholder: "Sana Tariq",
												className: "w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1834,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1830,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ jsxDEV("label", {
												htmlFor: "staff-role",
												className: "block text-xs font-semibold text-slate-700",
												children: "Role"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1843,
												columnNumber: 21
											}, this), /* @__PURE__ */ jsxDEV("select", {
												id: "staff-role",
												value: newStaffRole,
												onChange: (e) => setNewStaffRole(e.target.value),
												className: "w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700",
												children: [/* @__PURE__ */ jsxDEV("option", {
													value: "moderator",
													children: "Moderator"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1852,
													columnNumber: 23
												}, this), /* @__PURE__ */ jsxDEV("option", {
													value: "admin",
													children: "Admin"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1853,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1846,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1842,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1829,
										columnNumber: 17
									}, this),
									staffError && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5",
										children: staffError
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1859,
										columnNumber: 19
									}, this),
									staffFeedback && /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-lg p-2.5",
										children: staffFeedback
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1864,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "submit",
										disabled: savingStaff,
										className: "w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
										children: savingStaff ? "Saving..." : "Grant Staff Access"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1869,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1803,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1793,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 border-b border-slate-200 pb-3",
								children: [/* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1881,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("h2", {
									className: "text-base font-bold text-slate-900",
									children: "Authorized Platform Staff"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1882,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1880,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ jsxDEV(BadgeCheck, { className: "w-4 h-4 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1888,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "text-sm font-bold text-slate-900",
												children: "Primary Platform Admin"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1889,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ jsxDEV("span", {
												className: "px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-bold uppercase",
												children: "Bootstrapped"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1892,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1887,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-600",
										children: "ayanahmadpro75@gmail.com"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1896,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1886,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs font-semibold text-teal-800",
									children: "Always Active"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1898,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1885,
								columnNumber: 15
							}, this),
							staffMembers.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-500 py-4",
								children: "No additional staff moderators added yet."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1902,
								columnNumber: 17
							}, this) : /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-3",
								children: staffMembers.map((member) => /* @__PURE__ */ jsxDEV("div", {
									className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "space-y-0.5",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ jsxDEV("span", {
													className: "text-sm font-bold text-slate-900",
													children: member.displayName
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1914,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold capitalize",
													children: member.role
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1917,
													columnNumber: 27
												}, this),
												/* @__PURE__ */ jsxDEV("span", {
													className: `px-2 py-0.5 rounded-md text-[11px] font-semibold border ${member.active ? "bg-teal-50 border-teal-200 text-teal-800" : "bg-slate-100 border-slate-200 text-slate-600"}`,
													children: member.active ? "Active" : "Paused"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1920,
													columnNumber: 27
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1913,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600",
											children: [
												member.email,
												" · UID: ",
												/* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular",
													children: member.uid
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1931,
													columnNumber: 49
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1930,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1912,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => void handleToggleStaffActive(member),
											className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800",
											children: member.active ? "Pause" : "Activate"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1936,
											columnNumber: 25
										}, this), member.uid !== user.uid && /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => void handleRemoveStaff(member),
											className: "px-3 py-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-xs font-semibold text-rose-700",
											children: "Remove"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1944,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1935,
										columnNumber: 23
									}, this)]
								}, member.uid, true, {
									fileName: _jsxFileName,
									lineNumber: 1908,
									columnNumber: 21
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1906,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1879,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1792,
					columnNumber: 11
				}, this),
				activeTab === "themes" && /* @__PURE__ */ jsxDEV("section", {
					"data-testid": "admin-themes-studio",
					className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-6",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsxDEV(Palette, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1970,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("h2", {
										className: "text-lg font-bold text-slate-900",
										children: "Website & Dashboard Occasion Themes"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1971,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1969,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: "Switch the entire Kaam website, marketplace, charts, and Admin Dashboard to celebrate national days and seasonal festivals—or click Simple to restore the default clean style."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1975,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1968,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								"data-testid": "reset-simple-theme-btn",
								disabled: savingTheme || occasionTheme === "simple",
								onClick: () => void handleSelectOccasionTheme("simple"),
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-800 disabled:opacity-50 whitespace-nowrap",
								children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1989,
									columnNumber: 17
								}, this), "Reset to Simple"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1982,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1967,
							columnNumber: 13
						}, this),
						themeError && /* @__PURE__ */ jsxDEV("p", {
							role: "alert",
							className: "text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5",
							children: themeError
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1995,
							columnNumber: 15
						}, this),
						themeSuccess && /* @__PURE__ */ jsxDEV("p", {
							"data-testid": "admin-theme-feedback",
							className: "text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5 flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 2007,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", { children: themeSuccess }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 2008,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 2003,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
							children: OCCASION_THEME_LIST.map((item) => {
								const isActive = occasionTheme === item.id;
								return /* @__PURE__ */ jsxDEV("article", {
									className: `rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${isActive ? "border-teal-700 ring-2 ring-teal-700/15 bg-teal-50/40" : "border-slate-200 bg-[#FAFAF9] hover:border-slate-300"}`,
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "space-y-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "rounded-xl border border-slate-200/80 overflow-hidden",
											style: { backgroundColor: item.surfaceHex },
											children: [item.id !== "simple" && /* @__PURE__ */ jsxDEV("div", {
												className: "px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 text-white",
												style: { backgroundColor: item.bannerBgHex },
												children: [/* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
													motif: item.motif,
													className: "w-3.5 h-3.5 shrink-0"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 2035,
													columnNumber: 29
												}, this), /* @__PURE__ */ jsxDEV("span", {
													className: "truncate",
													children: [item.nameEn, " Festival Banner"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 2036,
													columnNumber: 29
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 2031,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "p-3 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsxDEV("span", {
														className: "w-6 h-6 rounded-md inline-flex items-center justify-center text-white text-[11px] font-bold",
														style: { backgroundColor: item.primaryHex },
														children: item.motif === "none" ? "ک" : /* @__PURE__ */ jsxDEV(OccasionMotifIcon, {
															motif: item.motif,
															className: "w-3.5 h-3.5"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 2048,
															columnNumber: 33
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 2041,
														columnNumber: 29
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "text-xs font-bold text-slate-900",
														children: item.nameEn
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 2051,
														columnNumber: 29
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 2040,
													columnNumber: 27
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "flex items-center gap-1",
													children: item.swatches.map((hex) => /* @__PURE__ */ jsxDEV("span", {
														className: "w-3.5 h-3.5 rounded-full border border-slate-300/80",
														style: { backgroundColor: hex },
														title: hex
													}, hex, false, {
														fileName: _jsxFileName,
														lineNumber: 2057,
														columnNumber: 31
													}, this))
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 2055,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 2039,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 2026,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ jsxDEV("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxDEV("h3", {
														className: "text-base font-bold text-slate-900",
														children: item.nameEn
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 2070,
														columnNumber: 27
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "font-urdu text-sm font-semibold text-slate-700",
														children: item.nameUr
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 2071,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 2069,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-[11px] font-semibold text-teal-700",
													children: [
														item.occasionDateEn,
														" · ",
														item.visualSummaryEn
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 2075,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-600 leading-relaxed",
													children: item.taglineEn
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 2078,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 2068,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 2024,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										"data-testid": `theme-card-btn-${item.id}`,
										disabled: savingTheme,
										onClick: () => void handleSelectOccasionTheme(item.id),
										className: `w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${isActive ? "bg-teal-700 text-white" : "bg-white border border-slate-300 hover:border-teal-700 text-slate-900"}`,
										children: isActive ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 2095,
											columnNumber: 27
										}, this), "Active Theme"] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 2094,
											columnNumber: 25
										}, this) : item.id === "simple" ? "Switch to Simple Look" : `Activate ${item.nameEn} Theme`
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 2082,
										columnNumber: 21
									}, this)]
								}, item.id, true, {
									fileName: _jsxFileName,
									lineNumber: 2016,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2012,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("form", {
							onSubmit: handleSaveThemeCustomNote,
							className: "rounded-2xl border border-slate-200 bg-[#FAFAF9] p-5 space-y-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("label", {
									htmlFor: "admin-theme-custom-note",
									className: "block text-sm font-bold text-slate-900",
									children: "Custom Festival Banner Greeting (Optional)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2116,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: "Override the default occasion message shown at the top of every page (up to 140 characters). Clear it to use the default greeting."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2122,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 2115,
									columnNumber: 17
								}, this), updatedBy && /* @__PURE__ */ jsxDEV("span", {
									className: "text-[11px] text-slate-500 shrink-0",
									children: ["Last updated by ", updatedBy]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 2128,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 2114,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-col sm:flex-row gap-2.5",
								children: [/* @__PURE__ */ jsxDEV("input", {
									id: "admin-theme-custom-note",
									type: "text",
									maxLength: 140,
									disabled: occasionTheme === "simple",
									value: customBannerNoteDraft,
									onChange: (e) => setCustomBannerNoteDraft(e.target.value),
									placeholder: occasionTheme === "simple" ? "Select a festival theme above to customize its banner greeting..." : `Custom greeting for ${themeDef.nameEn} (e.g. Special zero-fee weekend across Lahore & Karachi!)`,
									className: "flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 disabled:opacity-60"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2135,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "submit",
									disabled: savingTheme || occasionTheme === "simple",
									className: "px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap disabled:opacity-50",
									children: savingTheme ? "Saving..." : "Save Greeting Note"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 2149,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 2134,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 2110,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1963,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 654,
			columnNumber: 7
		}, this), zoomImage && /* @__PURE__ */ jsxDEV("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": zoomImage.label,
			className: "fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4",
			children: /* @__PURE__ */ jsxDEV("div", {
				className: "bg-white rounded-2xl max-w-3xl w-full p-4 space-y-3 shadow-2xl",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("span", {
						className: "text-sm font-bold text-slate-900",
						children: zoomImage.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 2172,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						"aria-label": "Close enlarged CNIC preview",
						onClick: () => setZoomImage(null),
						className: "p-1.5 rounded-lg text-slate-600 hover:bg-slate-100",
						children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 2179,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 2173,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 2171,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("img", {
					src: zoomImage.src,
					alt: zoomImage.label,
					loading: "lazy",
					decoding: "async",
					className: "w-full max-h-[75vh] object-contain rounded-xl bg-slate-50 border border-slate-200"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 2182,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 2170,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2164,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 649,
		columnNumber: 5
	}, this);
}
export { AdminDashboardPage };

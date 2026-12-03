import { I as BellRing, M as CircleCheck, O as History, T as MapPin, f as User, h as Star, j as Clock, v as ShieldCheck, z as ArrowRight } from "../entry-server.js";
import { _ as Bell, f as Heart, i as JobReviewForm, l as Wallet, m as Check, n as PhotoGalleryStrip, t as AcceptedJobChatPanel, u as Receipt } from "./AcceptedJobChatPanel-Si-837LJ.js";
import { i as Flag, t as VerifiedWorkerBadge } from "./VerifiedWorkerBadge-BCKTyN9b.js";
import { t as Repeat } from "./repeat-CP6ziCVd.js";
import { CnicKycPanel } from "./CnicKycPanel-D-DMfGMx.js";
import { n as Copy, t as Share2 } from "./share-2-XD0J1FXY.js";
import { s as Gift } from "./imageUpload-BdpvPuGZ.js";
import { F as canChatOnAcceptedJob, I as canRateCompletedJob, Nt as getJobReadinessInfo, Pt as getJobServiceDisplayName, S as buildConversationId, Wn as SERVICE_BY_ID, bt as formatWorkerAverageRating, ht as formatCurrencyRs, in as partitionUserTasks, nn as normalizeReferralCode, o as DISPUTE_CATEGORY_LABELS } from "./kaamLogic-C7VI75V4.js";
import { t as WorkerEarningsSummarySection } from "./WorkerEarningsSummarySection-CfJwht7n.js";
import { WorkerReviewsPanel } from "./WorkerReviewsPanel-DBG49goD.js";
import { WorkerVerificationPanel } from "./WorkerVerificationPanel-JP2oOOXO.js";
import { i as useAuth } from "./AuthContext-DRhFwz0D.js";
import { completeJobWithPayment, confirmJobPaid, subscribeAvailableWorkers, subscribePublicReviews, subscribeUserDisputes } from "./firestoreService-DPHwMBz9.js";
import { Suspense, lazy, useEffect, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
// src/components/ReferralRewardsPanel.tsx
var _jsxFileName$1 = "/app/applet/src/components/ReferralRewardsPanel.tsx";
function ReferralRewardsPanel({ userAccount, referralsEarned, onClaimCode }) {
	const [copiedCode, setCopiedCode] = useState(false);
	const [copiedLink, setCopiedLink] = useState(false);
	const [claimCodeInput, setClaimCodeInput] = useState("");
	const [claiming, setClaiming] = useState(false);
	const [claimFeedback, setClaimFeedback] = useState(null);
	const referralCode = userAccount.referralCode || "";
	const inviteUrl = typeof window !== "undefined" && referralCode ? `${window.location.origin}/signup?ref=${referralCode}` : "";
	const totalBonusPkr = (userAccount.referralCreditPkr || 0) + referralsEarned.length * 200;
	const handleCopy = async (text, type) => {
		if (!text) return;
		try {
			await navigator.clipboard.writeText(text);
			if (type === "code") {
				setCopiedCode(true);
				window.setTimeout(() => setCopiedCode(false), 2e3);
			} else {
				setCopiedLink(true);
				window.setTimeout(() => setCopiedLink(false), 2e3);
			}
		} catch {}
	};
	const handleClaimSubmit = async (e) => {
		e.preventDefault();
		setClaimFeedback(null);
		setClaiming(true);
		try {
			const res = await onClaimCode(claimCodeInput);
			setClaimFeedback(res);
			if (res.ok) setClaimCodeInput("");
		} finally {
			setClaiming(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("section", {
		"aria-label": "Referral rewards and invite bonuses",
		className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ jsxDEV(Gift, { className: "w-5 h-5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 69,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 68,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
						className: "text-lg font-bold text-slate-900",
						children: "Invite & Earn Referral Credits"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 72,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-600 mt-0.5",
						children: [
							"Share your code with neighbors or skilled technicians. When they join and verify, both of you earn ",
							formatCurrencyRs(200),
							" in referral credit."
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 73,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 71,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 67,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "text-left sm:text-right shrink-0",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500",
						children: "Total Credits Earned"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 80,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xl font-bold font-mono-tabular text-teal-800",
						children: formatCurrencyRs(totalBonusPkr)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 81,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 79,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 66,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5",
					children: [
						/* @__PURE__ */ jsxDEV("p", {
							className: "text-xs font-semibold text-slate-700",
							children: "Your Personal Referral Code"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 89,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV("code", {
								className: "flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-bold font-mono-tabular text-teal-900 tracking-wider",
								children: referralCode || "Generating..."
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 91,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								disabled: !referralCode,
								onClick: () => void handleCopy(referralCode, "code"),
								className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50",
								children: [copiedCode ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 100,
									columnNumber: 29
								}, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 100,
									columnNumber: 65
								}, this), copiedCode ? "Copied" : "Copy Code"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 94,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 90,
							columnNumber: 11
						}, this),
						inviteUrl && /* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center justify-between gap-2 pt-1",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] text-slate-500 truncate",
								children: inviteUrl
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 106,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => void handleCopy(inviteUrl, "link"),
								className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:border-teal-700 shrink-0",
								children: [copiedLink ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 112,
									columnNumber: 31
								}, this) : /* @__PURE__ */ jsxDEV(Share2, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 112,
									columnNumber: 77
								}, this), copiedLink ? "Link Copied" : "Copy Invite Link"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 107,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 105,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 88,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2.5",
					children: userAccount.referredByCode ? /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs font-semibold text-teal-800",
								children: "Welcome Referral Bonus Applied"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 122,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-bold text-slate-900",
								children: [
									"Code ",
									userAccount.referredByCode,
									" · +",
									formatCurrencyRs(200),
									" Credit"
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 123,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-600",
								children: "Your referral reward is recorded on your verified Kaam account."
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 126,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 121,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("form", {
						onSubmit: handleClaimSubmit,
						className: "space-y-2",
						children: [
							/* @__PURE__ */ jsxDEV("label", {
								htmlFor: "claim-ref-code",
								className: "block text-xs font-semibold text-slate-700",
								children: [
									"Invited by a friend? Claim ",
									formatCurrencyRs(200),
									" Bonus"
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 132,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ jsxDEV("input", {
									id: "claim-ref-code",
									type: "text",
									maxLength: 12,
									value: claimCodeInput,
									onChange: (e) => setClaimCodeInput(normalizeReferralCode(e.target.value)),
									placeholder: "Enter code (e.g. KAAMAYAN12)",
									className: "flex-1 px-3 py-2 text-xs font-mono-tabular bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 uppercase"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 136,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "submit",
									disabled: claiming || claimCodeInput.trim().length < 4,
									className: "px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap",
									children: claiming ? "Applying..." : "Claim Bonus"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 145,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 135,
								columnNumber: 15
							}, this),
							claimFeedback && /* @__PURE__ */ jsxDEV("p", {
								role: claimFeedback.ok ? "status" : "alert",
								className: `text-xs ${claimFeedback.ok ? "text-teal-800" : "text-rose-700"}`,
								children: claimFeedback.message
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 154,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 131,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 119,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 87,
				columnNumber: 7
			}, this),
			referralsEarned.length > 0 && /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ jsxDEV("p", {
					className: "text-xs font-semibold text-slate-700",
					children: [
						"Neighbors & Workers Joined via Your Code (",
						referralsEarned.length,
						")"
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 168,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "divide-y divide-slate-200 border border-slate-200 rounded-xl bg-[#FAFAF9]",
					children: referralsEarned.map((claim) => /* @__PURE__ */ jsxDEV("div", {
						className: "px-4 py-2.5 flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "font-semibold text-slate-800",
							children: claim.referredName
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 177,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "font-mono-tabular font-semibold text-teal-800",
							children: ["+", formatCurrencyRs(claim.bonusPkr)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 178,
							columnNumber: 17
						}, this)]
					}, claim.referredUid, true, {
						fileName: _jsxFileName$1,
						lineNumber: 173,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 171,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 167,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 62,
		columnNumber: 5
	}, this);
}
// src/pages/UserProfilePage.tsx
var _jsxFileName = "/app/applet/src/pages/UserProfilePage.tsx";
var DisputeReportModal = lazy(() => import("./DisputeReportModal-ColhDFVr.js").then((m) => ({ default: m.DisputeReportModal })));
var JobReceiptModal = lazy(() => import("./JobReceiptModal-BYKZWyGP.js").then((n) => n.n).then((m) => ({ default: m.JobReceiptModal })));
var WorkerProfileModal = lazy(() => import("./WorkerProfileModal-B0XprEuV.js").then((m) => ({ default: m.WorkerProfileModal })));
function UserProfilePage({ navigate }) {
	const { user, userAccount, workerProfile, fcmRegistration, pushPermission, enablePushAlerts, authReady, customerJobs, workerAssignedJobs: assignedWorkerJobs, bidNotifications, markBidNotificationsRead, referralsEarned, claimReferralCode } = useAuth();
	const [availableWorkers, setAvailableWorkers] = useState([]);
	const [reviews, setReviews] = useState([]);
	const [userDisputes, setUserDisputes] = useState([]);
	const [disputeTargetJob, setDisputeTargetJob] = useState(void 0);
	const [receiptJob, setReceiptJob] = useState(null);
	const [inspectWorker, setInspectWorker] = useState(null);
	const [taskView, setTaskView] = useState("active");
	const [updatingWorkerJobId, setUpdatingWorkerJobId] = useState(null);
	const [workerActionError, setWorkerActionError] = useState("");
	const [pushEnabling, setPushEnabling] = useState(false);
	const [pushStatusMessage, setPushStatusMessage] = useState("");
	const openWorkerProfileFromJob = (job) => {
		if (!job.assignedWorkerId) return;
		const matched = availableWorkers.find((w) => w.uid === job.assignedWorkerId);
		if (matched) {
			setInspectWorker(matched);
			return;
		}
		setInspectWorker({
			uid: job.assignedWorkerId,
			displayName: job.assignedWorkerName || "Skilled Worker",
			workerTitle: SERVICE_BY_ID[job.serviceType]?.nameEn || "Skilled Technician",
			photoUrl: "",
			primaryTrade: job.serviceType,
			trades: [job.serviceType],
			city: job.city,
			area: job.area,
			locationName: job.locationName,
			baseRate: job.agreedPrice || job.offeredPrice || 1e3,
			experienceYears: 1,
			bio: "",
			isAvailable: true,
			createdAt: null,
			updatedAt: null
		});
	};
	const handleWorkerCompletePaid = async (jobId, paid) => {
		setWorkerActionError("");
		setUpdatingWorkerJobId(jobId);
		try {
			await completeJobWithPayment(jobId, paid);
		} catch (err) {
			setWorkerActionError(err instanceof Error ? err.message : "Unable to update task completion.");
		} finally {
			setUpdatingWorkerJobId(null);
		}
	};
	const handleWorkerConfirmPaid = async (jobId) => {
		setWorkerActionError("");
		setUpdatingWorkerJobId(jobId);
		try {
			await confirmJobPaid(jobId);
		} catch (err) {
			setWorkerActionError(err instanceof Error ? err.message : "Unable to record payment.");
		} finally {
			setUpdatingWorkerJobId(null);
		}
	};
	useEffect(() => {
		if (!authReady || !user) {
			setReviews([]);
			setUserDisputes([]);
			return;
		}
		const unsubWorkers = subscribeAvailableWorkers(setAvailableWorkers);
		const unsubReviews = subscribePublicReviews(setReviews);
		const unsubDisputes = subscribeUserDisputes(user.uid, setUserDisputes);
		return () => {
			unsubWorkers();
			unsubReviews();
			unsubDisputes();
		};
	}, [authReady, user]);
	if (!authReady) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2",
			children: [/* @__PURE__ */ jsxDEV("h1", {
				className: "text-xl font-bold text-slate-900",
				children: "My Profile & Tasks"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 163,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("p", {
				className: "text-sm text-slate-600",
				children: "Loading your Kaam profile..."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 164,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 162,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 161,
		columnNumber: 7
	}, this);
	if (!user) return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-12 px-6 flex items-center justify-center",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto",
					children: /* @__PURE__ */ jsxDEV(User, { className: "w-5 h-5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 175,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 174,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("h1", {
					className: "text-xl font-bold text-slate-900",
					children: "Sign in to view your Profile & Tasks"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 177,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-sm text-slate-600 leading-relaxed",
					children: "Your active bookings, past completed services, and private account details are protected by sign-in."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 178,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-center gap-3 pt-2",
					children: [/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/login"),
						className: "px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold",
						children: "Sign In"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 183,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/signup"),
						className: "px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold",
						children: "Create Account"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 190,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 182,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 173,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 172,
		columnNumber: 7
	}, this);
	const { activeTasks, pastTasks } = partitionUserTasks(customerJobs, assignedWorkerJobs);
	const shownTasks = taskView === "active" ? activeTasks : pastTasks;
	const workerRating = workerProfile ? formatWorkerAverageRating(workerProfile.uid, reviews) : null;
	const statusText = {
		open: "Pending Offers",
		accepted: "Offer Accepted",
		in_progress: "In Progress",
		completed: "Completed",
		cancelled: "Cancelled"
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "max-w-5xl mx-auto space-y-6",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs font-semibold text-teal-700",
									children: "User Profile · پروفائل"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 220,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										/* @__PURE__ */ jsxDEV("h1", {
											className: "text-2xl font-bold text-slate-900",
											children: userAccount?.displayName || user.displayName || "Kaam Member"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 222,
											columnNumber: 15
										}, this),
										workerProfile && /* @__PURE__ */ jsxDEV(VerifiedWorkerBadge, {
											worker: workerProfile,
											size: "sm",
											showNonVerifiedStatus: true
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 226,
											columnNumber: 17
										}, this),
										workerRating && /* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800",
											children: [
												/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 230,
													columnNumber: 19
												}, this),
												"Worker Rating: ",
												workerRating.summaryLabel
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 229,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 221,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-600",
									children: [
										user.email,
										userAccount?.defaultArea ? ` · ${userAccount.defaultArea}` : "",
										workerProfile?.workerTitle ? ` · ${workerProfile.workerTitle}` : ""
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 235,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 219,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: pushEnabling,
									onClick: async () => {
										setPushEnabling(true);
										try {
											const res = await enablePushAlerts();
											setPushStatusMessage(res.message);
										} finally {
											setPushEnabling(false);
										}
									},
									className: `inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap disabled:opacity-60 ${fcmRegistration?.pushEnabled && pushPermission === "granted" ? "bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100" : "bg-[#FAFAF9] border-slate-300 hover:border-teal-700 text-slate-800"}`,
									children: [/* @__PURE__ */ jsxDEV(Bell, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 261,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV("span", { children: pushEnabling ? "Enabling Push..." : fcmRegistration?.pushEnabled && pushPermission === "granted" ? "Push Alerts Active" : "Enable Push Alerts" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 262,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 243,
									columnNumber: 13
								}, this),
								bidNotifications.unseenBidCount > 0 && /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => markBidNotificationsRead(),
									className: "inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-950 text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV(BellRing, { className: "w-3.5 h-3.5 text-amber-700" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 276,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("span", { children: [
										"Mark ",
										bidNotifications.unseenBidCount,
										" New Bids Seen"
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 277,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 271,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => navigate("/app", "post=1"),
									className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV("span", { children: "Post a Task" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 285,
										columnNumber: 15
									}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 286,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 280,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 242,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 218,
						columnNumber: 9
					}, this),
					pushStatusMessage && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5",
						children: pushStatusMessage
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 292,
						columnNumber: 11
					}, this),
					bidNotifications.unseenBidCount > 0 && /* @__PURE__ */ jsxDEV("div", {
						role: "status",
						className: "bg-amber-50 border border-amber-300 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ jsxDEV(BellRing, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 303,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-sm font-bold text-amber-950",
									children: [
										bidNotifications.unseenBidCount,
										" new worker",
										" ",
										bidNotifications.unseenBidCount === 1 ? "bid received" : "bids received",
										" on your active tasks"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 305,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-amber-900",
									children: "Review incoming Rupee bids below or open the Marketplace to accept a worker."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 310,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 304,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 302,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => markBidNotificationsRead(),
							className: "px-3.5 py-2 rounded-lg bg-white border border-amber-300 hover:border-amber-500 text-xs font-semibold text-amber-950 whitespace-nowrap shrink-0",
							children: "Dismiss Alert"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 315,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 298,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Active Tasks"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 328,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5",
									children: activeTasks.length
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 329,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 327,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(Clock, { className: "w-5 h-5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 333,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 326,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Pending Bids on Active Tasks"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 338,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-amber-700 mt-0.5",
									children: bidNotifications.totalPendingBids
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 339,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 337,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(BellRing, { className: "w-5 h-5 text-amber-700" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 343,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 336,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Past Tasks (Completed / Cancelled)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 348,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-2xl font-bold font-mono-tabular text-slate-900 mt-0.5",
									children: pastTasks.length
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 349,
									columnNumber: 15
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 347,
									columnNumber: 13
								}, this), /* @__PURE__ */ jsxDEV(History, { className: "w-5 h-5 text-slate-600" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 353,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 346,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 325,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("section", {
						className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4",
							children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-base font-bold text-slate-900",
								children: "Your Tasks"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 359,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								role: "tablist",
								"aria-label": "Filter user tasks",
								className: "inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1",
								children: [/* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": taskView === "active",
									onClick: () => setTaskView("active"),
									className: `px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${taskView === "active" ? "bg-white text-teal-800 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [
										"Active Tasks (",
										activeTasks.length,
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 365,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									role: "tab",
									"aria-selected": taskView === "past",
									onClick: () => setTaskView("past"),
									className: `px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${taskView === "past" ? "bg-white text-slate-900 border border-slate-200" : "text-slate-600 hover:text-slate-900"}`,
									children: [
										"Past Tasks (",
										pastTasks.length,
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 378,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 360,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 358,
							columnNumber: 11
						}, this), shownTasks.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
							className: "py-10 text-center space-y-3",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-6 h-6 text-slate-400 mx-auto" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 396,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-sm text-slate-600",
								children: taskView === "active" ? "You have no active tasks right now." : "You have no past completed or cancelled tasks yet."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 397,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 395,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-3",
							children: shownTasks.map((job) => {
								const pendingBids = bidNotifications.pendingOffersByJobId[job.id] || [];
								const hasNewBid = bidNotifications.jobIdsWithNewBids.includes(job.id);
								const existingReview = reviews.find((r) => r.jobId === job.id);
								const showLiveChat = canChatOnAcceptedJob(job, user.uid);
								const canRate = canRateCompletedJob(job, reviews, user.uid);
								return /* @__PURE__ */ jsxDEV("div", {
									className: `p-4 rounded-xl border space-y-3 ${hasNewBid ? "bg-amber-50/40 border-amber-300" : "bg-[#FAFAF9] border-slate-200"}`,
									children: [
										/* @__PURE__ */ jsxDEV("div", {
											className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ jsxDEV("h3", {
															className: "text-sm font-bold text-slate-900",
															children: job.title
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 424,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "text-xs font-semibold text-teal-800",
															children: statusText[job.status]
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 425,
															columnNumber: 27
														}, this),
														hasNewBid && /* @__PURE__ */ jsxDEV("span", {
															className: "px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wide",
															children: [
																"New Bid (",
																pendingBids.length,
																")"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 429,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 423,
													columnNumber: 25
												}, this), /* @__PURE__ */ jsxDEV("p", {
													className: "text-xs text-slate-600 flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ jsxDEV("span", { children: getJobServiceDisplayName(job) }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 435,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 436,
															columnNumber: 27
														}, this),
														/* @__PURE__ */ jsxDEV("span", {
															className: "inline-flex items-center gap-1",
															children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 text-slate-500" }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 438,
																columnNumber: 29
															}, this), job.locationName || `${job.area}, ${job.city}`]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 437,
															columnNumber: 27
														}, this),
														(() => {
															if (!getJobReadinessInfo(job).isVerified) return null;
															return /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
																"aria-hidden": "true",
																children: "·"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 446,
																columnNumber: 33
															}, this), /* @__PURE__ */ jsxDEV("span", {
																className: "inline-flex items-center gap-1 text-teal-800 font-medium",
																children: [/* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3 h-3 text-teal-700" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 448,
																	columnNumber: 35
																}, this), "Access & Equipment Verified"]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 447,
																columnNumber: 33
															}, this)] }, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 445,
																columnNumber: 31
															}, this);
														})(),
														job.assignedWorkerName && /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
															"aria-hidden": "true",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 456,
															columnNumber: 31
														}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Worker: ", job.assignedWorkerName] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 457,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 455,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 434,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 422,
												columnNumber: 23
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex items-center gap-4 shrink-0",
												children: [/* @__PURE__ */ jsxDEV("span", {
													className: "font-mono-tabular text-sm font-bold text-slate-900",
													children: formatCurrencyRs(job.agreedPrice || job.offeredPrice)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 464,
													columnNumber: 25
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => {
														if (hasNewBid) markBidNotificationsRead(job.id);
														navigate("/app");
													},
													className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap",
													children: pendingBids.length > 0 ? "Review Bids in Marketplace" : "Open in Marketplace"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 467,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 463,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 421,
											columnNumber: 21
										}, this),
										pendingBids.length > 0 && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2.5 border-t border-slate-200/80 space-y-2",
											children: [/* @__PURE__ */ jsxDEV("p", {
												className: "text-[11px] font-semibold text-slate-700",
												children: [
													"Incoming Worker Bids (",
													pendingBids.length,
													"):"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 482,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
												children: pendingBids.map((offer) => /* @__PURE__ */ jsxDEV("div", {
													className: "px-3 py-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ jsxDEV("p", {
															className: "font-semibold text-slate-900 truncate",
															children: offer.workerName
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 492,
															columnNumber: 33
														}, this), /* @__PURE__ */ jsxDEV("p", {
															className: "text-[11px] text-slate-500 truncate",
															children: [
																"~",
																offer.etaMinutes,
																" min ETA",
																offer.note ? ` · ${offer.note}` : ""
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 495,
															columnNumber: 33
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 491,
														columnNumber: 31
													}, this), /* @__PURE__ */ jsxDEV("span", {
														className: "font-mono-tabular font-bold text-teal-800 shrink-0",
														children: formatCurrencyRs(offer.proposedPrice)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 499,
														columnNumber: 31
													}, this)]
												}, `${job.id}_${offer.workerId}`, true, {
													fileName: _jsxFileName,
													lineNumber: 487,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 485,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 481,
											columnNumber: 23
										}, this),
										showLiveChat && /* @__PURE__ */ jsxDEV(AcceptedJobChatPanel, {
											job,
											currentUserId: user.uid,
											currentUserName: userAccount?.displayName || user.displayName || "Kaam Member",
											emailVerified: user.emailVerified,
											defaultOpen: false,
											onOpenFullInbox: (targetJob) => {
												const convId = targetJob.assignedWorkerId ? buildConversationId(targetJob.customerId, targetJob.assignedWorkerId) : "";
												navigate("/app", convId ? `tab=inbox&conv=${encodeURIComponent(convId)}` : "tab=inbox");
											}
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 509,
											columnNumber: 23
										}, this),
										job.assignedWorkerId === user.uid && (job.status === "accepted" || job.status === "in_progress") && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "text-[11px] text-slate-600",
												children: "Finished the work & received payment?"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 530,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [/* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: updatingWorkerJobId === job.id,
													onClick: () => handleWorkerCompletePaid(job.id, true),
													className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
													children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 540,
														columnNumber: 31
													}, this), updatingWorkerJobId === job.id ? "Saving..." : "Completed & Payment Received"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 534,
													columnNumber: 29
												}, this), /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													disabled: updatingWorkerJobId === job.id,
													onClick: () => handleWorkerCompletePaid(job.id, false),
													className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold disabled:opacity-60",
													children: "Mark Completed (Unpaid)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 545,
													columnNumber: 29
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 533,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 529,
											columnNumber: 25
										}, this),
										job.assignedWorkerId === user.uid && job.status === "completed" && (job.paymentStatus || "unpaid") !== "paid" && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ jsxDEV("span", {
												className: "text-[11px] font-medium text-amber-800",
												children: "Completed · Payment not yet added to Earnings Summary"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 561,
												columnNumber: 27
											}, this), /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												disabled: updatingWorkerJobId === job.id,
												onClick: () => handleWorkerConfirmPaid(job.id),
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-60",
												children: [/* @__PURE__ */ jsxDEV(Wallet, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 570,
													columnNumber: 29
												}, this), updatingWorkerJobId === job.id ? "Saving..." : "Payment Received — Add to Earnings"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 564,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 560,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
											photos: job.issuePhotoDataUrls,
											label: "Issue Photos"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 578,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ jsxDEV(PhotoGalleryStrip, {
											photos: job.completionPhotoDataUrls,
											label: "Completion Photos"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 579,
											columnNumber: 21
										}, this),
										canRate && /* @__PURE__ */ jsxDEV(JobReviewForm, { job }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 581,
											columnNumber: 33
										}, this),
										job.status === "completed" && existingReview && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2.5 border-t border-slate-200 text-xs text-slate-600 flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 585,
												columnNumber: 25
											}, this), /* @__PURE__ */ jsxDEV("span", { children: [
												"Rating: ",
												existingReview.rating,
												"/5",
												existingReview.comment ? ` — "${existingReview.comment}"` : ""
											] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 586,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 584,
											columnNumber: 23
										}, this),
										(job.assignedWorkerId || job.status === "completed") && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ jsxDEV("div", {
												className: "flex flex-wrap items-center gap-3",
												children: [job.status === "completed" && /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => setReceiptJob(job),
													className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline",
													children: [/* @__PURE__ */ jsxDEV(Receipt, { className: "w-3.5 h-3.5" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 602,
														columnNumber: 31
													}, this), "View / Download Receipt"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 597,
													columnNumber: 29
												}, this), job.assignedWorkerId && job.customerId === user.uid && /* @__PURE__ */ jsxDEV("button", {
													type: "button",
													onClick: () => openWorkerProfileFromJob(job),
													className: "inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline",
													children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 612,
														columnNumber: 31
													}, this), canRate ? "Open Worker Profile & Rate" : "View Worker Profile"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 607,
													columnNumber: 29
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 595,
												columnNumber: 25
											}, this), job.assignedWorkerId && /* @__PURE__ */ jsxDEV("button", {
												type: "button",
												onClick: () => setDisputeTargetJob(job),
												className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700",
												children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 623,
													columnNumber: 29
												}, this), "Report Dispute"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 618,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 594,
											columnNumber: 23
										}, this)
									]
								}, job.id, true, {
									fileName: _jsxFileName,
									lineNumber: 413,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 404,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 357,
						columnNumber: 9
					}, this),
					workerActionError && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2",
						children: workerActionError
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 637,
						columnNumber: 11
					}, this),
					workerProfile && /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ jsxDEV(WorkerEarningsSummarySection, {
							workerProfile,
							currentUserId: user.uid,
							assignedJobs: assignedWorkerJobs
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 645,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV(WorkerReviewsPanel, {
							workerId: workerProfile.uid,
							reviews,
							compact: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 650,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 644,
						columnNumber: 11
					}, this),
					(() => {
						const favIds = userAccount?.favoriteWorkerIds || [];
						const favWorkers = availableWorkers.filter((w) => favIds.includes(w.uid));
						if (favWorkers.length === 0) return null;
						return /* @__PURE__ */ jsxDEV("section", {
							"aria-label": "Saved favorite workers",
							className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2 border-b border-slate-200 pb-3",
								children: [/* @__PURE__ */ jsxDEV(Heart, { className: "w-4 h-4 fill-rose-600 text-rose-600 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 665,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("h2", {
									className: "text-base font-bold text-slate-900",
									children: [
										"Saved Favorite Workers (",
										favWorkers.length,
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 666,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 664,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: favWorkers.map((worker) => /* @__PURE__ */ jsxDEV("div", {
									className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsxDEV("p", {
											className: "text-sm font-bold text-slate-900 truncate",
											children: worker.displayName
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 677,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-xs text-slate-600 truncate",
											children: [
												SERVICE_BY_ID[worker.primaryTrade]?.nameEn,
												" · ",
												worker.area,
												", ",
												worker.city
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 680,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 676,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => setInspectWorker(worker),
											className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap",
											children: [/* @__PURE__ */ jsxDEV(Star, { className: "w-3.5 h-3.5 fill-amber-500 text-amber-500" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 690,
												columnNumber: 25
											}, this), "Profile & Rate"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 685,
											columnNumber: 23
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											onClick: () => navigate("/app", `post=1&worker=${encodeURIComponent(worker.uid)}`),
											className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap",
											children: [/* @__PURE__ */ jsxDEV(Repeat, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 698,
												columnNumber: 25
											}, this), "Book Again"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 693,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 684,
										columnNumber: 21
									}, this)]
								}, worker.uid, true, {
									fileName: _jsxFileName,
									lineNumber: 672,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 670,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 660,
							columnNumber: 13
						}, this);
					})(),
					userAccount && /* @__PURE__ */ jsxDEV(ReferralRewardsPanel, {
						userAccount,
						referralsEarned,
						onClaimCode: async (code) => {
							try {
								const res = await claimReferralCode(code);
								return {
									ok: true,
									message: `Code ${res.code} applied! +${formatCurrencyRs(res.bonusPkr)} credit added.`
								};
							} catch (err) {
								return {
									ok: false,
									message: err instanceof Error ? err.message : "Unable to apply referral code."
								};
							}
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 711,
						columnNumber: 11
					}, this),
					(workerProfile || userAccount?.accountType !== "customer") && /* @__PURE__ */ jsxDEV(WorkerVerificationPanel, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 732,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV(CnicKycPanel, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 735,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("section", {
						className: "bg-white border border-slate-200 rounded-2xl p-6 space-y-4",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-4 h-4 text-rose-700 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 742,
										columnNumber: 17
									}, this), /* @__PURE__ */ jsxDEV("h2", {
										className: "text-base font-bold text-slate-900",
										children: "Reported Disputes & Platform Safety"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 743,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 741,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-500",
									children: "Report booking or safety issues for review by verified Kaam staff."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 747,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 740,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setDisputeTargetJob(null),
								className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-semibold",
								children: [/* @__PURE__ */ jsxDEV(Flag, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 756,
									columnNumber: 15
								}, this), "Report an Issue"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 751,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 739,
							columnNumber: 11
						}, this), userDisputes.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
							className: "text-xs text-slate-500",
							children: "No disputes filed from your account."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 762,
							columnNumber: 13
						}, this) : /* @__PURE__ */ jsxDEV("div", {
							className: "space-y-3",
							children: userDisputes.map((d) => /* @__PURE__ */ jsxDEV("div", {
								className: "p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1.5 text-xs",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "font-bold text-slate-900",
											children: d.jobTitle
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 771,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold capitalize text-slate-700",
											children: d.status
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 772,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 770,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-slate-600",
										children: [DISPUTE_CATEGORY_LABELS[d.category] || d.category, d.reportedUserName ? ` · Against ${d.reportedUserName}` : ""]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 776,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-slate-700",
										children: d.description
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 780,
										columnNumber: 19
									}, this),
									d.resolutionNote && /* @__PURE__ */ jsxDEV("p", {
										className: "p-2.5 rounded-lg bg-white border border-slate-200 text-slate-800",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "font-semibold",
											children: "Staff Resolution: "
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 783,
											columnNumber: 23
										}, this), d.resolutionNote]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 782,
										columnNumber: 21
									}, this)
								]
							}, d.id, true, {
								fileName: _jsxFileName,
								lineNumber: 766,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 764,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 738,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 217,
				columnNumber: 7
			}, this),
			receiptJob && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(JobReceiptModal, {
					job: receiptJob,
					onClose: () => setReceiptJob(null)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 796,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 795,
				columnNumber: 9
			}, this),
			inspectWorker && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(WorkerProfileModal, {
					worker: inspectWorker,
					reviews,
					customerJobs,
					isPreferred: false,
					onClose: () => setInspectWorker(null),
					onRequestWorker: (w) => navigate("/app", `post=1&worker=${encodeURIComponent(w.uid)}`)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 802,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 801,
				columnNumber: 9
			}, this),
			disputeTargetJob !== void 0 && /* @__PURE__ */ jsxDEV(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsxDEV(DisputeReportModal, {
					open: true,
					onClose: () => setDisputeTargetJob(void 0),
					job: disputeTargetJob ?? void 0,
					reporterId: user.uid,
					reporterName: userAccount?.displayName || user.displayName || "Kaam Member",
					reporterRole: disputeTargetJob && disputeTargetJob.assignedWorkerId === user.uid ? "worker" : "customer"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 815,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 814,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 216,
		columnNumber: 5
	}, this);
}
export { UserProfilePage };

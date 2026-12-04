import { B as Bot, D as MessageSquare, I as CircleCheck, O as MapPin, P as Clock, S as Send, W as ArrowRight, _ as TriangleAlert, d as useLanguage, h as User, j as History, m as Wrench, w as RefreshCw, y as Sparkles, z as Briefcase } from "../entry-server.js";
import { t as LoaderCircle } from "./loader-circle-l0t0Pchd.js";
import { t as Phone } from "./phone-DxlPJKab.js";
import { t as RotateCcw } from "./rotate-ccw-ko8nddAw.js";
import { t as ShieldAlert } from "./shield-alert-CsaLtTpr.js";
import { t as Users } from "./users-CagxZTKc.js";
import { i as useAuth } from "./AuthContext-Dvs2Bg5l.js";
import { createServiceJob, fetchAvailableWorkersSnapshot, fetchOpenJobsSnapshot, subscribeMarketplaceWorkers, subscribeOpenJobs, subscribePublicReviews } from "./firestoreService-Bi8PbcV-.js";
import { A as buildStructuredJobTitle, H as computeFairPriceHint, Qn as NEIGHBORHOOD_ANCHORS, Xn as SERVICE_BY_ID, _t as formatCurrencyRs, bn as sanitizeText, en as isWorkerVerifiedBadge, qn as CORE_SERVICES, st as filterAndRankWorkers } from "./kaamLogic-CZR4QLYr.js";
import { t as parseApiJsonResponse } from "./apiClient-BQAFSXmA.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
// src/utils/kaamAi.ts
var KAAM_AI_SUPPORTED_TRADES = [
	"plumber",
	"electrician",
	"carpenter",
	"cleaner",
	"ac_repair"
];
var KAAM_AI_TRADE_LABELS = {
	plumber: {
		en: "Plumber",
		ur: "پلمبر"
	},
	electrician: {
		en: "Electrician",
		ur: "الیکٹریشن"
	},
	carpenter: {
		en: "Carpenter",
		ur: "بڑھئی"
	},
	cleaner: {
		en: "House Cleaning",
		ur: "گھر کی صفائی"
	},
	ac_repair: {
		en: "AC Technician",
		ur: "اے سی ٹیکنیشن"
	}
};
var TRADE_ALIAS_MAP = [
	{
		trade: "ac_repair",
		patterns: [
			/^ac_repair$/i,
			/\bac\b/i,
			/a\.c\./i,
			/air\s*condition/i,
			/\bsplit\b/i,
			/\bhvac\b/i,
			/\bcooling\b/i,
			/\bfridge\b/i,
			/\brefrigerator\b/i,
			/washing\s*machine/i,
			/اے\s*سی/
		]
	},
	{
		trade: "plumber",
		patterns: [
			/^plumber$/i,
			/\bplumb/i,
			/\bpipe\b/i,
			/\bsink\b/i,
			/\btap\b/i,
			/\bnalka\b/i,
			/\bflush\b/i,
			/\bgutter\b/i,
			/\bwater\s*motor\b/i,
			/پلمبر/,
			/نلکا/,
			/پائپ/
		]
	},
	{
		trade: "electrician",
		patterns: [
			/^electrician$/i,
			/\belectric/i,
			/\bwiring\b/i,
			/\bwire\b/i,
			/\bbreaker\b/i,
			/\bswitch\b/i,
			/\bsocket\b/i,
			/\bups\b/i,
			/\bfan\b/i,
			/\bbijli\b/i,
			/الیکٹریشن/,
			/بجلی/,
			/سوئچ/
		]
	},
	{
		trade: "carpenter",
		patterns: [
			/^carpenter$/i,
			/\bcarpent/i,
			/\bwood/i,
			/\bdoor\b/i,
			/\bhinge\b/i,
			/\bcabinet\b/i,
			/\bcupboard\b/i,
			/\bfurniture\b/i,
			/\block\b/i,
			/\bbarhai\b/i,
			/بڑھئی/,
			/لکڑی/,
			/دروازہ/
		]
	},
	{
		trade: "cleaner",
		patterns: [
			/^cleaner$/i,
			/\bclean/i,
			/\bsafai\b/i,
			/\bmop\b/i,
			/\bwashing\b/i,
			/\bdeep\s*clean/i,
			/\bhouse\s*keep/i,
			/صفائی/
		]
	}
];
var EXTRA_WORKER_TRADE_ALIAS_MAP = [
	{
		trade: "painter",
		patterns: [
			/^painter$/i,
			/\bpaint(er|ing)?\b/i,
			/\brang\b/i,
			/\bwhitewash\b/i,
			/پینٹر/,
			/رنگ/
		]
	},
	{
		trade: "handyman",
		patterns: [
			/^handyman$/i,
			/\bhandyman\b/i,
			/\bdrill(ing)?\b/i,
			/\bmounting\b/i,
			/\bgeneral\s*repair\b/i,
			/عام\s*مرمت/
		]
	},
	{
		trade: "ironer",
		patterns: [
			/^ironer$/i,
			/\biron(er|man|ing)?\b/i,
			/\bpress(ing)?\b/i,
			/\bistri\b/i,
			/استری/
		]
	},
	{
		trade: "other",
		patterns: [
			/^other$/i,
			/\bmason\b/i,
			/\bmistri\b/i,
			/\btile\b/i,
			/\bwelder\b/i,
			/\bwelding\b/i,
			/\bgardener\b/i,
			/\bmali\b/i,
			/\bmover/i,
			/\bshifting\b/i,
			/\bsolar\b/i,
			/\bpest\b/i,
			/مستری/,
			/ویلڈر/,
			/مالی/
		]
	}
];
var ALL_SERVICE_TRADE_IDS = [
	"plumber",
	"electrician",
	"carpenter",
	"cleaner",
	"ac_repair",
	"painter",
	"handyman",
	"ironer",
	"other"
];
function normalizeKaamAiTrade(raw) {
	if (typeof raw !== "string") return null;
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (KAAM_AI_SUPPORTED_TRADES.includes(trimmed)) return trimmed;
	const lower = trimmed.toLowerCase();
	for (const entry of TRADE_ALIAS_MAP) if (entry.patterns.some((rx) => rx.test(lower) || rx.test(trimmed))) return entry.trade;
	return null;
}
function normalizeWorkerJobTrade(raw) {
	if (typeof raw !== "string") return null;
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (ALL_SERVICE_TRADE_IDS.includes(trimmed)) return trimmed;
	const core = normalizeKaamAiTrade(trimmed);
	if (core) return core;
	const lower = trimmed.toLowerCase();
	for (const entry of EXTRA_WORKER_TRADE_ALIAS_MAP) if (entry.patterns.some((rx) => rx.test(lower) || rx.test(trimmed))) return entry.trade;
	return null;
}
function getKaamAiTradePricing(trade, scopeCount = 1, customOfferPkr) {
	const def = SERVICE_BY_ID[trade] || CORE_SERVICES[0];
	const hint = computeFairPriceHint(trade, Math.max(1, Math.min(10, Math.round(scopeCount || 1))), customOfferPkr && Number.isFinite(customOfferPkr) ? customOfferPkr : def.suggestedStartPrice);
	const label = KAAM_AI_TRADE_LABELS[trade];
	return {
		trade,
		tradeNameEn: label.en,
		tradeNameUr: label.ur,
		typicalRangeLabel: def.typicalRangeLabel,
		suggestedStartPricePkr: def.suggestedStartPrice,
		minFairPricePkr: hint.minFairPrice,
		recommendedPricePkr: hint.recommendedPrice,
		maxFairPricePkr: hint.maxFairPrice,
		oneLineExplanation: `${label.en} visits typically start at ${formatCurrencyRs(hint.minFairPrice)}–${formatCurrencyRs(hint.maxFairPrice)} (${def.typicalRangeLabel} overall depending on parts and job size).`
	};
}
function detectKaamAiSafetyHazard(text) {
	const raw = (text || "").trim();
	const lower = raw.toLowerCase();
	if (/gas\s*leak|sui\s*gas|gas\s*smell|gas\s*ki\s*boo|گیس\s*لیک|گیس\s*کی\s*بو/.test(lower) || /گیس\s*لیک|گیس\s*کی\s*بو/.test(raw)) return {
		hasHazard: true,
		hazardType: "gas_leak",
		oneLineTipEn: "Safety first: turn off the main gas valve, open windows, and avoid switches or flames right now.",
		oneLineTipUr: "حفاظتی ہدایت: فوراً گیس کا مین والو بند کریں، کھڑکیاں کھولیں، اور ماچس یا بجلی کے سوئچ نہ چلائیں۔"
	};
	if (/exposed\s*wir|live\s*wire|bare\s*wire|spark|short\s*circuit|electric\s*shock|current\s*(aa|lag)|nangi\s*taar|chingari|کرنٹ|چنگاری|ننگی\s*تار/.test(lower) || /کرنٹ|چنگاری|ننگی\s*تار/.test(raw)) return {
		hasHazard: true,
		hazardType: "exposed_wiring",
		oneLineTipEn: "Safety first: switch off the main breaker immediately and do not touch any exposed or sparking wires.",
		oneLineTipUr: "حفاظتی ہدایت: فوراً مین بریکر بند کر دیں اور کھلی یا چنگاری والی تاروں کو ہاتھ نہ لگائیں۔"
	};
	if (/(water|geyser|motor|tank).*(shock|current|spark)|(shock|current|spark).*(water|geyser|motor|tap)/.test(lower)) return {
		hasHazard: true,
		hazardType: "water_electric",
		oneLineTipEn: "Safety first: turn off the power supply to the wet appliance or motor before going near it.",
		oneLineTipUr: "حفاظتی ہدایت: گیلے آلات یا واٹر موٹر کے قریب جانے سے پہلے اس کی بجلی بند کر دیں۔"
	};
	return {
		hasHazard: false,
		hazardType: null,
		oneLineTipEn: "",
		oneLineTipUr: ""
	};
}
function findEligibleWorkersForKaamAi(workers, params) {
	const cleanCity = sanitizeText(params.city || "", 60).toLowerCase();
	const cleanArea = sanitizeText(params.area || "", 100);
	const limit = Math.min(25, Math.max(1, Math.round(params.limit || 10)));
	const eligiblePool = workers.filter((w) => {
		if (!w || !w.uid || !w.isAvailable) return false;
		if (params.excludeUserId && w.uid === params.excludeUserId) return false;
		if (cleanCity && (w.city || "").trim().toLowerCase() !== cleanCity) return false;
		return true;
	});
	return filterAndRankWorkers(eligiblePool, params.trade, params.city || "", cleanArea, false, "match", params.reviews || [], false).slice(0, limit).map((w) => ({
		uid: w.uid,
		displayName: sanitizeText(w.displayName || "Skilled Worker", 80),
		workerTitle: sanitizeText(w.workerTitle || KAAM_AI_TRADE_LABELS[params.trade].en, 80),
		city: sanitizeText(w.city || "", 60),
		area: sanitizeText(w.area || "", 100),
		baseRate: Math.round(Number(w.baseRate || 0)),
		isVerified: isWorkerVerifiedBadge(w),
		isAvailable: Boolean(w.isAvailable),
		areaMatchScore: w.areaMatchScore
	}));
}
function readJobTimestampMs(value) {
	if (typeof value === "number") return value;
	if (value instanceof Date) return value.getTime();
	if (value && typeof value === "object") {
		const maybe = value;
		if (typeof maybe.toMillis === "function") return maybe.toMillis();
		if (typeof maybe.seconds === "number") return maybe.seconds * 1e3;
	}
	return 0;
}
function jobMatchesWorkerTrades(job, targetTrades) {
	if (targetTrades.length === 0) return true;
	if (targetTrades.includes(job.serviceType)) return true;
	if (job.serviceType === "other" && (targetTrades.includes("painter") || targetTrades.includes("handyman"))) return true;
	return false;
}
var SKILL_STOP_WORDS = /* @__PURE__ */ new Set([
	"with",
	"and",
	"for",
	"the",
	"all",
	"your",
	"work",
	"service",
	"services",
	"skilled",
	"expert",
	"experienced",
	"years",
	"home",
	"house",
	"repair",
	"kaam",
	"reliable",
	"fast"
]);
function extractWorkerSkillTokens(skills) {
	if (!skills) return [];
	const tokens = `${skills.workerTitle || ""} ${skills.bio || ""}`.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
	return Array.from(new Set(tokens.filter((tok) => !SKILL_STOP_WORDS.has(tok)))).slice(0, 12);
}
function findMatchingOpenJobsForWorker(jobs, params) {
	const includeAllOpen = params.includeAllOpen === true;
	const requestedTradesSet = /* @__PURE__ */ new Set();
	if (!includeAllOpen) {
		const rawTrades = [...Array.isArray(params.trades) ? params.trades : [], ...params.trade !== void 0 ? [params.trade] : []];
		for (const rawItem of rawTrades) {
			const normalized = normalizeWorkerJobTrade(rawItem);
			if (normalized) requestedTradesSet.add(normalized);
		}
		if (requestedTradesSet.size === 0 && Array.isArray(params.workerProfileTrades)) {
			for (const profileTrade of params.workerProfileTrades) if (ALL_SERVICE_TRADE_IDS.includes(profileTrade)) requestedTradesSet.add(profileTrade);
		}
		if (requestedTradesSet.size === 0 && params.workerProfileSkills?.primaryTrade && ALL_SERVICE_TRADE_IDS.includes(params.workerProfileSkills.primaryTrade)) requestedTradesSet.add(params.workerProfileSkills.primaryTrade);
	}
	const appliedTrades = Array.from(requestedTradesSet);
	const profileTradesSet = /* @__PURE__ */ new Set([...Array.isArray(params.workerProfileTrades) ? params.workerProfileTrades : [], ...params.workerProfileSkills?.primaryTrade ? [params.workerProfileSkills.primaryTrade] : []]);
	const skillTokens = extractWorkerSkillTokens(params.workerProfileSkills);
	const rawCity = typeof params.city === "string" ? sanitizeText(params.city, 60) : "";
	const filterCity = /^(all|any|pakistan|everywhere|tamam|sab)$/i.test(rawCity) ? "" : rawCity;
	const rawArea = typeof params.area === "string" ? sanitizeText(params.area, 100) : "";
	const boostCity = (filterCity || params.preferredCity || "").trim().toLowerCase();
	const boostArea = (rawArea || params.preferredArea || "").trim().toLowerCase();
	const keyword = typeof params.keyword === "string" ? sanitizeText(params.keyword, 100).toLowerCase() : "";
	const workerBaseRate = typeof params.workerProfileSkills?.baseRate === "number" && params.workerProfileSkills.baseRate > 0 ? Math.round(params.workerProfileSkills.baseRate) : 0;
	const limit = Math.min(25, Math.max(1, Math.round(params.limit || 20)));
	const visibleOpenJobs = jobs.filter((job) => {
		if (!job || job.status !== "open") return false;
		if (params.currentUserId && job.customerId === params.currentUserId) return false;
		if (job.preferredWorkerId && job.preferredWorkerId.trim() !== "" && job.preferredWorkerId !== params.currentUserId) return false;
		return true;
	});
	const tradeAndKeywordMatches = visibleOpenJobs.filter((job) => {
		const haystack = [
			job.title,
			job.description,
			job.customServiceName || "",
			job.area,
			job.city,
			...job.scopeItems || []
		].join(" ").toLowerCase();
		const tradeFits = jobMatchesWorkerTrades(job, appliedTrades);
		const skillTextFits = appliedTrades.length > 0 && job.serviceType === "other" && skillTokens.some((tok) => haystack.includes(tok));
		if (!tradeFits && !skillTextFits) return false;
		if (keyword) {
			const tokens = keyword.split(/[\s,]+/).filter((t) => t.length >= 2);
			if (tokens.length > 0 && !tokens.some((tok) => haystack.includes(tok))) return false;
		}
		return true;
	});
	const normFilterCity = filterCity.toLowerCase();
	const cityFiltered = normFilterCity ? tradeAndKeywordMatches.filter((job) => (job.city || "").trim().toLowerCase() === normFilterCity) : tradeAndKeywordMatches;
	const otherCityCount = normFilterCity ? Math.max(0, tradeAndKeywordMatches.length - cityFiltered.length) : 0;
	return {
		matchedJobs: cityFiltered.map((job) => {
			const isDirectToMe = Boolean(params.currentUserId && job.preferredWorkerId === params.currentUserId);
			const jCity = (job.city || "").trim().toLowerCase();
			const jArea = (job.area || "").trim().toLowerCase();
			const haystack = [
				job.title,
				job.description,
				job.customServiceName || "",
				...job.scopeItems || []
			].join(" ").toLowerCase();
			const tradeLabelEn = job.serviceType === "other" && job.customServiceName?.trim() ? sanitizeText(job.customServiceName, 60) : SERVICE_BY_ID[job.serviceType]?.nameEn || job.serviceType;
			let score = 0;
			const skillMatchReasons = [];
			if (isDirectToMe) {
				score += 50;
				skillMatchReasons.push("Direct request sent to you");
			}
			if (profileTradesSet.has(job.serviceType)) {
				score += 20;
				skillMatchReasons.push(`Matches your ${tradeLabelEn} skill`);
			} else if (appliedTrades.includes(job.serviceType)) {
				score += 14;
				skillMatchReasons.push(`Matches ${tradeLabelEn}`);
			}
			const matchedSkillTokens = skillTokens.filter((tok) => haystack.includes(tok));
			if (matchedSkillTokens.length > 0) {
				score += Math.min(24, matchedSkillTokens.length * 10);
				skillMatchReasons.push(`Skill fit: ${matchedSkillTokens.slice(0, 2).join(", ")}`);
			}
			if (boostArea && jArea) {
				if (jArea.includes(boostArea) || boostArea.includes(jArea)) {
					score += 15;
					skillMatchReasons.push(`Near ${job.area}`);
				} else if (boostArea.split(/[\s,]+/).filter((tok) => tok.length >= 3).some((tok) => jArea.includes(tok))) {
					score += 8;
					skillMatchReasons.push(`Near ${job.area}`);
				}
			}
			if (boostCity && jCity === boostCity) {
				score += 10;
				if (!skillMatchReasons.some((r) => r.startsWith("Near "))) skillMatchReasons.push(`In ${job.city}`);
			}
			const offeredPrice = Math.round(Number(job.offeredPrice || 0));
			if (workerBaseRate > 0 && offeredPrice >= workerBaseRate) {
				score += 6;
				skillMatchReasons.push(`Meets your ${formatCurrencyRs(workerBaseRate)} base rate`);
			}
			if (job.urgency === "now") score += 4;
			else if (job.urgency === "today") score += 2;
			return {
				rawCreatedMs: readJobTimestampMs(job.createdAt),
				item: {
					id: job.id,
					serviceType: job.serviceType,
					tradeLabelEn,
					title: sanitizeText(job.title || `${tradeLabelEn} Request`, 120),
					description: sanitizeText(job.description || "", 240),
					scopeItems: (job.scopeItems || []).map((s) => sanitizeText(s, 100)).filter(Boolean),
					city: sanitizeText(job.city || "", 60),
					area: sanitizeText(job.area || "", 100),
					offeredPrice,
					urgency: job.urgency || "today",
					scheduledFor: sanitizeText(job.scheduledFor || "", 40),
					customerName: sanitizeText(job.customerName || "Customer", 60),
					isDirectToMe,
					siteAccessConfirmed: job.siteAccessConfirmed === true,
					equipmentReadyConfirmed: job.equipmentReadyConfirmed === true,
					matchScore: score,
					skillMatchReasons: skillMatchReasons.slice(0, 3)
				}
			};
		}).sort((a, b) => {
			if (b.item.matchScore !== a.item.matchScore) return b.item.matchScore - a.item.matchScore;
			if (b.rawCreatedMs !== a.rawCreatedMs) return b.rawCreatedMs - a.rawCreatedMs;
			return b.item.offeredPrice - a.item.offeredPrice;
		}).slice(0, limit).map((s) => s.item),
		totalOpenScanned: visibleOpenJobs.length,
		otherCityCount,
		appliedTrades,
		appliedCity: filterCity,
		appliedArea: rawArea
	};
}
function selectDiscoveredJobsForPresentation(candidates, selectedJobIds) {
	if (!Array.isArray(candidates) || candidates.length === 0) return [];
	const cleanIds = Array.from(new Set(selectedJobIds.filter((id) => typeof id === "string").map((id) => id.trim()).filter(Boolean)));
	if (cleanIds.length === 0) return candidates;
	const byId = new Map(candidates.map((job) => [job.id, job]));
	const curated = [];
	for (const id of cleanIds) {
		const found = byId.get(id);
		if (found) curated.push(found);
	}
	return curated.length > 0 ? curated : candidates;
}
function extractMeaningfulKeywords(text, maxTokens = 12) {
	const tokens = (text || "").toLowerCase().match(/[a-z0-9]{3,}/g) || [];
	return Array.from(new Set(tokens.filter((tok) => !SKILL_STOP_WORDS.has(tok)))).slice(0, maxTokens);
}
function buildCompletedJobHistorySummary(jobs, limit = 12) {
	if (!Array.isArray(jobs) || jobs.length === 0) return [];
	return jobs.filter((job) => job && job.status === "completed").sort((a, b) => readJobTimestampMs(b.updatedAt) - readJobTimestampMs(a.updatedAt)).slice(0, Math.min(25, Math.max(1, limit))).map((job) => {
		const tradeLabelEn = job.serviceType === "other" && job.customServiceName?.trim() ? sanitizeText(job.customServiceName, 60) : SERVICE_BY_ID[job.serviceType]?.nameEn || job.serviceType;
		const scopeItems = (job.scopeItems || []).map((s) => sanitizeText(s, 100)).filter(Boolean);
		const title = sanitizeText(job.title || `${tradeLabelEn} Job`, 120);
		const rawKeywords = extractMeaningfulKeywords([
			title,
			job.description || "",
			job.customServiceName || "",
			...scopeItems
		].join(" "), 10);
		return {
			id: job.id,
			title,
			serviceType: job.serviceType,
			tradeLabelEn,
			scopeItems: scopeItems.slice(0, 4),
			city: sanitizeText(job.city || "", 60),
			area: sanitizeText(job.area || "", 100),
			settledPricePkr: Math.round(Number(job.agreedPrice || job.offeredPrice || 0)),
			keywords: rawKeywords
		};
	});
}
function findHistoryMatchedOpenJobsForWorker(openJobs, completedJobs, options) {
	const history = buildCompletedJobHistorySummary(completedJobs, 15);
	if (history.length === 0) return [];
	const candidateResult = findMatchingOpenJobsForWorker(openJobs, {
		includeAllOpen: true,
		currentUserId: options?.currentUserId,
		preferredCity: options?.preferredCity,
		preferredArea: options?.preferredArea,
		limit: 25
	});
	if (candidateResult.matchedJobs.length === 0) return [];
	const limit = Math.min(10, Math.max(1, Math.round(options?.limit || 4)));
	const picks = [];
	for (const openJob of candidateResult.matchedJobs) {
		const openHaystack = [
			openJob.title,
			openJob.description,
			openJob.tradeLabelEn,
			...openJob.scopeItems || []
		].join(" ").toLowerCase();
		let bestPast = null;
		let bestScore = 0;
		let bestOverlapKeywords = [];
		let bestSameArea = false;
		for (const past of history) {
			let score = 0;
			const tradeMatches = past.serviceType === openJob.serviceType;
			if (tradeMatches) score += 18;
			const overlap = past.keywords.filter((tok) => openHaystack.includes(tok));
			if (overlap.length > 0) score += Math.min(36, overlap.length * 12);
			const sameArea = Boolean(past.area && openJob.area) && (past.area.toLowerCase().includes(openJob.area.toLowerCase()) || openJob.area.toLowerCase().includes(past.area.toLowerCase()));
			if (sameArea) score += 14;
			else if (past.city && openJob.city && past.city.toLowerCase() === openJob.city.toLowerCase()) score += 6;
			if (past.settledPricePkr > 0 && openJob.offeredPrice >= Math.round(past.settledPricePkr * .85)) score += 6;
			if ((tradeMatches || overlap.length >= 2) && score > bestScore) {
				bestScore = score;
				bestPast = past;
				bestOverlapKeywords = overlap;
				bestSameArea = sameArea;
			}
		}
		if (bestPast && bestScore >= 20) {
			const reasonParts = [];
			if (bestOverlapKeywords.length > 0) reasonParts.push(`Similar to "${bestPast.title}" (${bestOverlapKeywords.slice(0, 2).join(", ")})`);
			else reasonParts.push(`Matches your completed ${bestPast.tradeLabelEn} job "${bestPast.title}"`);
			if (bestSameArea) reasonParts.push(`same area (${openJob.area})`);
			else if (bestPast.settledPricePkr > 0 && openJob.offeredPrice >= bestPast.settledPricePkr) reasonParts.push(`offer beats past ${formatCurrencyRs(bestPast.settledPricePkr)} job`);
			picks.push({
				job: openJob,
				reason: reasonParts.join(" · "),
				similarPastJobTitle: bestPast.title,
				matchConfidence: bestScore >= 36 ? "high" : "medium",
				historyScore: bestScore
			});
		}
	}
	return picks.sort((a, b) => {
		if (b.historyScore !== a.historyScore) return b.historyScore - a.historyScore;
		return b.job.matchScore - a.job.matchScore;
	}).slice(0, limit);
}
function selectSuggestedForYouJobs(candidates, picks) {
	if (!Array.isArray(candidates) || candidates.length === 0 || !Array.isArray(picks)) return [];
	const byId = new Map(candidates.map((job) => [job.id, job]));
	const seen = /* @__PURE__ */ new Set();
	const result = [];
	for (const item of picks) {
		const jobId = typeof item.jobId === "string" ? item.jobId.trim() : "";
		if (!jobId || seen.has(jobId)) continue;
		const job = byId.get(jobId);
		if (!job) continue;
		seen.add(jobId);
		const similarPastJobTitle = sanitizeText(item.similarPastJobTitle || "", 120);
		const reason = sanitizeText(item.reason || (similarPastJobTitle ? `Similar to your completed job "${similarPastJobTitle}"` : `Matches your completed ${job.tradeLabelEn} history`), 220);
		result.push({
			job,
			reason,
			similarPastJobTitle,
			matchConfidence: item.matchConfidence === "medium" ? "medium" : "high",
			historyScore: 50
		});
	}
	return result;
}
function buildWorkerCompletedHistoryContext(completedJobs, limit = 8) {
	const summaries = buildCompletedJobHistorySummary(completedJobs, limit);
	if (summaries.length === 0) return "completedJobHistory: 0 completed jobs recorded yet";
	const formatted = summaries.map((item, idx) => `#${idx + 1} "${item.title}" (${item.tradeLabelEn}, ${item.area}, ${item.city}, Rs.${item.settledPricePkr}${item.scopeItems.length > 0 ? `, scope: ${item.scopeItems.slice(0, 2).join("; ")}` : ""})`).join(" | ");
	return `completedJobHistory (${summaries.length}): ${formatted}`;
}
function buildKaamAiWorkerProfileContext(options) {
	const parts = [];
	if (options.hasWorkerProfile) {
		const tradeList = (options.trades || []).join(", ") || "not specified";
		const expLabel = typeof options.experienceYears === "number" && options.experienceYears > 0 ? `, experience=${options.experienceYears}yr` : "";
		const rateLabel = typeof options.baseRate === "number" && options.baseRate > 0 ? `, baseRate=Rs.${Math.round(options.baseRate)}` : "";
		const bioLabel = options.bio?.trim() ? `, skillsSummary="${sanitizeText(options.bio, 180)}"` : "";
		parts.push(`Signed-in user has Worker Profile${options.workerTitle ? ` (${sanitizeText(options.workerTitle, 60)})` : ""}: trades=[${tradeList}]${expLabel}${rateLabel}, base city="${sanitizeText(options.city || "", 60) || "Lahore"}", area="${sanitizeText(options.area || "", 80) || "not set"}"${bioLabel}`);
	} else parts.push("Signed-in worker profile: none created yet");
	if (typeof options.openJobsCount === "number" && options.openJobsCount >= 0) parts.push(`live open customer jobs in feed=${options.openJobsCount}`);
	if (Array.isArray(options.completedJobs)) parts.push(buildWorkerCompletedHistoryContext(options.completedJobs, 6));
	return `Worker Discovery Mode Profile Context: ${parts.join("; ")}.`;
}
function normalizeKaamAiUrgency(raw) {
	if (typeof raw !== "string") return "today";
	const lower = raw.trim().toLowerCase();
	if (lower === "now" || lower === "urgent" || lower === "asap" || lower === "emergency" || lower === "abhi" || lower === "foran") return "now";
	if (lower === "scheduled" || lower === "later" || lower === "tomorrow" || lower === "kal") return "scheduled";
	return "today";
}
function sanitizeCreateJobArgs(rawArgs, defaults) {
	const trade = normalizeKaamAiTrade(rawArgs.trade);
	if (!trade) return {
		ok: false,
		error: "Unsupported or unclear trade. Kaam AI supports plumber, electrician, carpenter, cleaner, and AC technician (ac_repair)."
	};
	const city = sanitizeText(typeof rawArgs.city === "string" && rawArgs.city.trim() ? rawArgs.city : defaults?.defaultCity || "Lahore", 60);
	const area = sanitizeText(typeof rawArgs.area === "string" && rawArgs.area.trim() ? rawArgs.area : defaults?.defaultArea || "", 100);
	if (city.length < 2 || area.length < 2) return {
		ok: false,
		error: "A valid city and neighborhood/area are required before posting the job."
	};
	const rawScope = Array.isArray(rawArgs.scopeItems) ? rawArgs.scopeItems.filter((item) => typeof item === "string").map((item) => sanitizeText(item, 120)).filter(Boolean).slice(0, 8) : [];
	const description = sanitizeText(typeof rawArgs.description === "string" ? rawArgs.description : "", 600);
	const scopeItems = rawScope.length > 0 ? rawScope : [sanitizeText(typeof rawArgs.title === "string" && rawArgs.title.trim() ? rawArgs.title : description || `${KAAM_AI_TRADE_LABELS[trade].en} inspection & repair`, 120)];
	const title = typeof rawArgs.title === "string" && rawArgs.title.trim().length >= 3 ? sanitizeText(rawArgs.title, 120) : buildStructuredJobTitle(trade, scopeItems);
	const urgency = normalizeKaamAiUrgency(rawArgs.urgency);
	const scheduledFor = urgency === "now" ? "Within 1–2 hours" : urgency === "scheduled" ? sanitizeText(typeof rawArgs.scheduledFor === "string" ? rawArgs.scheduledFor : "Scheduled visit", 40) || "Scheduled visit" : "Today";
	const pricing = getKaamAiTradePricing(trade, scopeItems.length);
	const parsedPrice = Number(rawArgs.offeredPricePkr);
	const offeredPricePkr = Number.isFinite(parsedPrice) ? Math.min(1e6, Math.max(100, Math.round(parsedPrice))) : pricing.recommendedPricePkr;
	const userConfirmed = rawArgs.userConfirmed === true;
	return {
		ok: true,
		value: {
			trade,
			title,
			scopeItems,
			description: description || `${title} in ${area}, ${city}.`,
			city,
			area,
			urgency,
			scheduledFor,
			offeredPricePkr,
			userConfirmed
		}
	};
}
function buildKaamAiCatalogPricingSnapshot(workers, options) {
	const targetCity = sanitizeText(options?.city || "Lahore", 60);
	const targetArea = sanitizeText(options?.area || "", 100);
	const lines = KAAM_AI_SUPPORTED_TRADES.map((trade) => {
		const pricing = getKaamAiTradePricing(trade, 1);
		const localCount = findEligibleWorkersForKaamAi(workers, {
			trade,
			city: targetCity,
			area: targetArea,
			excludeUserId: options?.excludeUserId,
			reviews: options?.reviews,
			limit: 25
		}).length;
		const anyCityCount = localCount > 0 ? localCount : findEligibleWorkersForKaamAi(workers, {
			trade,
			city: "",
			area: "",
			excludeUserId: options?.excludeUserId,
			reviews: options?.reviews,
			limit: 25
		}).length;
		return `- ${trade} (${pricing.tradeNameEn}): range ${pricing.typicalRangeLabel}, standard visit Rs. ${pricing.recommendedPricePkr.toLocaleString("en-PK")} (${localCount} online in ${targetCity || "your city"}${localCount === 0 && anyCityCount > 0 ? `, ${anyCityCount} across Pakistan` : ""})`;
	});
	return `Verified Kaam Catalog Rates & Live Availability (${targetCity || "Pakistan"}${targetArea ? ` · ${targetArea}` : ""}):\n${lines.join("\n")}`;
}
function isWorkerJobSeekingText(text) {
	const raw = (text || "").trim();
	if (!raw) return false;
	const lower = raw.toLowerCase();
	if (/\b(i\s*(am|'m)\s*(a\s*)?.*look(ing)?\s*(for\s*)?(work|job|jobs|tasks?)|look(ing)?\s+for\s+.*(work|job|jobs|tasks?)\s*(to\s+do|to\s+perform)?|want\s+(work|a\s+job|jobs)\s*(to\s+perform|to\s+do)?|find\s+(me\s+)?(open\s+)?(work|jobs|tasks?)|show\s+(me\s+)?(all\s+)?(posted|open)\s+(work|jobs|tasks?)|jobs?\s+i\s+can\s+(do|perform)|available\s+(work|jobs)\s+for\s+me)\b/i.test(lower)) return true;
	if (/\b(kaam\s+(chahiye|dhund|dhoond|mil\s*sakta|bata|dikha)|mujhe\s+.*kaam\s+karna|open\s+jobs?\s+dikha|posted\s+kaam)\b/i.test(lower)) return true;
	if (/(کام\s*(ڈھونڈ|تلاش|چاہیے|کرنا\s*چاہتا|دکھائیں)|موجودہ\s*کام|دستیاب\s*کام|پوسٹ\s*شدہ\s*کام)/.test(raw)) return true;
	return false;
}
function pickQuickReplySuggestions(params) {
	if (params.sending || params.hasPostedOutcome || !params.lastAssistantText.trim()) return [];
	const text = params.lastAssistantText.trim();
	const isUrduScript = /[\u0600-\u06FF]/.test(text);
	const isRomanUrdu = !isUrduScript && /\b(aap|kya|chahiye|hai|hain|mein|kar|dein|masla|kab|abhi|aaj|shehar|tamam|dikhayen|bataen|milega|mil\s*sakte)\b/i.test(text) && /\b(mein|chahiye|hai|hain|kar|aaj|abhi|kaun|kahan|masla|tamam|dein|dikhayen|bataen)\b/i.test(text);
	if (params.isWorkerSearchMode) {
		if (isUrduScript) return [{
			label: "تمام شہروں کے کام دکھائیں",
			text: "تمام شہروں میں دستیاب اوپن کام دکھائیں۔"
		}, {
			label: "تمام کیٹیگریز کے کام",
			text: "تمام ٹریڈز کے پوسٹ شدہ کام دکھائیں۔"
		}];
		if (isRomanUrdu) return [{
			label: "Tamam Shehron Ke Kaam",
			text: "Tamam cities mein open jobs dikhayen."
		}, {
			label: "Sab Trades Ke Kaam",
			text: "Sab trades ke posted kaam dikhayen."
		}];
		return [{
			label: "Show All Cities",
			text: "Show matching open jobs across all cities in Pakistan."
		}, {
			label: "Show All Open Trades",
			text: "Show all open posted jobs across every trade."
		}];
	}
	const hasSummaryCard = /(Urgency:|Suggested Offer:|Suggested PKR Offer:|Shall I post|Kya main ye job post|خلاصہ:)/i.test(text);
	const asksConfirmation = /\b(confirm|post|proceed|go ahead|summary)\b/i.test(text) || /(پوسٹ|کنفرم|تصدیق)/.test(text) || /(Rs\.?|PKR)\s*[\d,]+/i.test(text);
	const asksUrgency = !hasSummaryCard && (/\b(when|urgent|urgency|today|now|schedule|kab)\b/i.test(text) || /(کب|فوری|آج)/.test(text));
	if (isUrduScript) {
		const replies = [];
		if (asksConfirmation) replies.push({
			label: "جی ہاں، جاب پوسٹ کریں",
			text: "جی ہاں، تفصیل درست ہے، ابھی جاب پوسٹ کر دیں۔",
			isConfirm: true
		});
		if (asksUrgency) {
			replies.push({
				label: "ابھی (فوری)",
				text: "مجھے ابھی فوری کاریگر چاہیے۔"
			});
			replies.push({
				label: "آج کسی وقت",
				text: "آج کسی بھی وقت کام ہو جائے۔"
			});
		}
		if (replies.length === 0) replies.push({
			label: "جی ہاں، پوسٹ کریں",
			text: "جی ہاں، پوسٹ کر دیں۔",
			isConfirm: true
		});
		return replies.slice(0, 3);
	}
	if (isRomanUrdu) {
		const replies = [];
		if (asksConfirmation) replies.push({
			label: "Haan, Post Kar Dein",
			text: "Haan, summary theek hai, please job post kar dein.",
			isConfirm: true
		});
		if (asksUrgency) {
			replies.push({
				label: "Abhi (Urgent)",
				text: "Abhi urgent chahiye."
			});
			replies.push({
				label: "Aaj hi",
				text: "Aaj kisi bhi waqt."
			});
		}
		if (replies.length === 0) replies.push({
			label: "Haan Confirm",
			text: "Haan, post kar dein.",
			isConfirm: true
		});
		return replies.slice(0, 3);
	}
	const replies = [];
	if (asksConfirmation) replies.push({
		label: "Yes, Post Job Now",
		text: "Yes, I confirm this summary. Please post the job and notify eligible workers.",
		isConfirm: true
	});
	if (asksUrgency) {
		replies.push({
			label: "Urgent (Now)",
			text: "Urgent, I need a worker right now."
		});
		replies.push({
			label: "Today",
			text: "Today is fine."
		});
	}
	if (replies.length === 0) replies.push({
		label: "Confirm & Post",
		text: "Yes, confirm and post this job.",
		isConfirm: true
	});
	return replies.slice(0, 3);
}
function isExplicitUserConfirmation(text) {
	const raw = (text || "").trim();
	if (!raw) return false;
	const lower = raw.toLowerCase();
	if (/^(yes|yeah|yep|yup|ok|okay|sure|confirm|confirmed|go ahead|post it|post job|book it|haan|han|hanji|ji|ji haan|theek hai|thik hai|kar dein|post kar dein|bilkul)[\s!.,؟۔]*$/i.test(lower)) return true;
	if (/\b(yes,?\s*(please\s*)?(post|confirm|go ahead)|confirm(ed)?\s*(and\s*)?post|haan\s*post|post\s*kar\s*d(o|ein)|theek\s*hai\s*post)\b/i.test(lower)) return true;
	if (/^(ہاں|جی\s*ہاں|جی|ٹھیک\s*ہے|پوسٹ\s*کریں|پوسٹ\s*کر\s*دیں|کنفرم)[\s!.,؟۔]*$/.test(raw)) return true;
	return /(پوسٹ\s*کر|کنفرم\s*ہے|ہاں\s*پوسٹ)/.test(raw);
}
// src/components/KaamAiAssistant.tsx
var _jsxFileName$1 = "/app/applet/src/components/KaamAiAssistant.tsx";
function renderCleanMessageText(text) {
	return text.split("\n").map((line, lineIdx) => {
		const segments = line.replace(/(^|\s)\*([^*\n]+)\*(\s|$|[.,!?])/g, "$1$2$3").split(/(\*\*[^*\n]+\*\*)/g);
		return /* @__PURE__ */ jsxDEV("span", {
			className: "block min-h-[1.25em]",
			children: segments.map((seg, segIdx) => {
				if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) return /* @__PURE__ */ jsxDEV("strong", {
					className: "font-bold",
					children: seg.slice(2, -2)
				}, segIdx, false, {
					fileName: _jsxFileName$1,
					lineNumber: 146,
					columnNumber: 15
				}, this);
				return /* @__PURE__ */ jsxDEV("span", { children: seg }, segIdx, false, {
					fileName: _jsxFileName$1,
					lineNumber: 151,
					columnNumber: 18
				}, this);
			})
		}, lineIdx, false, {
			fileName: _jsxFileName$1,
			lineNumber: 142,
			columnNumber: 7
		}, this);
	});
}
async function executeKaamAiFetch(params) {
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 55e3);
	let res;
	try {
		res = await fetch("/api/kaam-ai/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			signal: controller.signal,
			body: JSON.stringify({
				contents: params.contents,
				stream: true,
				userContext: params.userContext
			})
		});
	} catch (err) {
		window.clearTimeout(timeoutId);
		if (err instanceof DOMException && err.name === "AbortError") throw new Error("Kaam AI took too long to respond. Please tap Retry.");
		throw err;
	}
	try {
		if (!(res.headers.get("content-type") || "").includes("text/event-stream") || !res.body) {
			const parsed = await parseApiJsonResponse(res, "Kaam AI");
			if (!parsed.ok || !parsed.data) {
				const err = new Error(parsed.errorMessage || "Kaam AI could not process your request right now.");
				err.status = parsed.status;
				err.errorCode = parsed.errorCode;
				throw err;
			}
			return parsed.data;
		}
		const reader = res.body.getReader();
		const decoder = new TextDecoder();
		let buffer = "";
		let streamedText = "";
		let finalPayload = null;
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			buffer += decoder.decode(value, { stream: true });
			let boundary = buffer.indexOf("\n\n");
			while (boundary !== -1) {
				const rawEvent = buffer.slice(0, boundary).trim();
				buffer = buffer.slice(boundary + 2);
				boundary = buffer.indexOf("\n\n");
				for (const line of rawEvent.split("\n")) {
					if (!line.startsWith("data:")) continue;
					const jsonStr = line.slice(5).trim();
					if (!jsonStr) continue;
					let parsed;
					try {
						parsed = JSON.parse(jsonStr);
					} catch {
						continue;
					}
					if (parsed.type === "delta" && typeof parsed.text === "string") {
						streamedText += parsed.text;
						params.onDelta(streamedText);
					} else if (parsed.type === "error") throw new Error(typeof parsed.error === "string" ? parsed.error : "Kaam AI upstream stream encountered an error.");
					else if (parsed.type === "done") finalPayload = parsed;
				}
			}
		}
		if (!finalPayload || !finalPayload.ok) {
			if (streamedText.trim()) return {
				ok: true,
				replyText: streamedText,
				functionCalls: [],
				assistantContent: {
					role: "model",
					parts: [{ text: streamedText }]
				}
			};
			throw new Error(finalPayload?.error || "Kaam AI stream closed unexpectedly.");
		}
		return finalPayload;
	} catch (err) {
		if (err instanceof DOMException && err.name === "AbortError") throw new Error("Kaam AI took too long to respond. Please tap Retry.");
		throw err;
	} finally {
		window.clearTimeout(timeoutId);
	}
}
async function fetchKaamAiTurn(params) {
	try {
		return await executeKaamAiFetch(params);
	} catch (err) {
		const status = err?.status;
		const message = err instanceof Error ? err.message : "";
		if (!(status === 503 || /high demand|slowly|took.*long|temporarily|unavailable/i.test(message))) throw err;
		params.onRetryStatus?.("Server busy — retrying smoothly...");
		await new Promise((resolve) => window.setTimeout(resolve, 1200));
		return await executeKaamAiFetch(params);
	}
}
var STARTER_PROMPTS = [
	{
		label: "English · Kitchen Leak",
		prompt: "My kitchen sink pipe is leaking badly in Gulberg III Lahore, urgent."
	},
	{
		label: "Roman Urdu · AC Service",
		prompt: "DHA Phase 5 Lahore mein split AC cooling nahi kar raha, aaj service chahiye."
	},
	{
		label: "اردو · بجلی کی تار",
		prompt: "جوہر ٹاؤن لاہور میں سوئچ بورڈ سے چنگاری نکل رہی ہے، ابھی الیکٹریشن چاہیے۔"
	},
	{
		label: "Worker · Find Posted Work",
		prompt: "I am a plumber looking for posted work I can do.",
		badgeTone: "worker"
	}
];
function KaamAiAssistant({ city, area, workers, reviews, openJobs, completedJobs: completedJobsProp, workerProfile: workerProfileProp, onRequireLogin, onRequireSignup, onJobCreated, onFocusJob, onFocusWorkerJob, renderWorkerJobCards, renderSuggestedJobCards, submitButtonLabel = "Ask AI", isDedicatedPage = false }) {
	const { user, userAccount, workerProfile: contextWorkerProfile, workerOpenJobs: contextOpenJobs, workerAssignedJobs } = useAuth();
	const prefersReducedMotion = useReducedMotion();
	const effectiveWorkerProfile = workerProfileProp ?? contextWorkerProfile ?? null;
	const effectiveOpenJobs = openJobs && openJobs.length > 0 ? openJobs : contextOpenJobs || [];
	const completedHistoryJobs = useMemo(() => (completedJobsProp && completedJobsProp.length > 0 ? completedJobsProp : workerAssignedJobs || []).filter((job) => job.status === "completed"), [completedJobsProp, workerAssignedJobs]);
	const [expanded, setExpanded] = useState(true);
	const [messages, setMessages] = useState([]);
	const [streamingText, setStreamingText] = useState("");
	const [inputText, setInputText] = useState("");
	const [sending, setSending] = useState(false);
	const [statusStep, setStatusStep] = useState("");
	const [dispatchPhase, setDispatchPhase] = useState("idle");
	const [errorText, setErrorText] = useState("");
	const [authNeededPrompt, setAuthNeededPrompt] = useState(false);
	const [authPromptPurpose, setAuthPromptPurpose] = useState("customer_post");
	const [contactNeededPrompt, setContactNeededPrompt] = useState(false);
	const [safetyAlert, setSafetyAlert] = useState(null);
	const [postedOutcome, setPostedOutcome] = useState(null);
	const [assistantMode, setAssistantMode] = useState("customer");
	const [workerSearchPerformed, setWorkerSearchPerformed] = useState(false);
	const [workerSearchMeta, setWorkerSearchMeta] = useState(null);
	const [suggestedLoading, setSuggestedLoading] = useState(false);
	const [suggestedError, setSuggestedError] = useState("");
	const [suggestedPicks, setSuggestedPicks] = useState([]);
	const [contactPhone, setContactPhone] = useState("");
	const [contactAddress, setContactAddress] = useState("");
	const geminiHistoryRef = useRef([]);
	const confirmedForSessionRef = useRef(false);
	const scrollContainerRef = useRef(null);
	const lastAutoPhoneRef = useRef("");
	const lastAutoAddressRef = useRef("");
	const lastSuggestedFetchKeyRef = useRef("");
	const starterPrompts = useMemo(() => {
		const base = [...STARTER_PROMPTS];
		if (effectiveWorkerProfile) base[3] = {
			label: "Worker Discovery · Match My Skills",
			prompt: `Analyze my ${effectiveWorkerProfile.workerTitle?.trim() || "skilled worker"} profile skills and completed job history to find open jobs I can perform.`,
			badgeTone: "worker"
		};
		return base;
	}, [effectiveWorkerProfile]);
	const catalogSnapshot = useMemo(() => buildKaamAiCatalogPricingSnapshot(workers, {
		city: city || "Lahore",
		area: area || userAccount?.defaultArea || "",
		excludeUserId: user?.uid,
		reviews
	}), [
		workers,
		city,
		area,
		userAccount?.defaultArea,
		user?.uid,
		reviews
	]);
	const workerContextSnapshot = useMemo(() => buildKaamAiWorkerProfileContext({
		hasWorkerProfile: Boolean(effectiveWorkerProfile),
		workerTitle: effectiveWorkerProfile?.workerTitle,
		trades: effectiveWorkerProfile?.trades,
		bio: effectiveWorkerProfile?.bio,
		experienceYears: effectiveWorkerProfile?.experienceYears,
		baseRate: effectiveWorkerProfile?.baseRate,
		city: effectiveWorkerProfile?.city || city || "Lahore",
		area: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || "",
		openJobsCount: user ? effectiveOpenJobs.length : void 0,
		completedJobs: user ? completedHistoryJobs : void 0
	}), [
		effectiveWorkerProfile,
		city,
		area,
		userAccount?.defaultArea,
		user,
		effectiveOpenJobs.length,
		completedHistoryJobs
	]);
	const openJobsForSuggestions = useMemo(() => user ? findMatchingOpenJobsForWorker(effectiveOpenJobs, {
		includeAllOpen: true,
		currentUserId: user.uid,
		preferredCity: effectiveWorkerProfile?.city || city || "Lahore",
		preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || "",
		limit: 20
	}).matchedJobs : [], [
		user,
		effectiveOpenJobs,
		effectiveWorkerProfile,
		city,
		area,
		userAccount?.defaultArea
	]);
	const completedHistorySummaries = useMemo(() => buildCompletedJobHistorySummary(completedHistoryJobs, 10), [completedHistoryJobs]);
	const fetchSuggestedForYou = async (forceRefresh = false) => {
		if (!user || completedHistorySummaries.length === 0 || openJobsForSuggestions.length === 0) {
			setSuggestedPicks([]);
			setSuggestedError("");
			return;
		}
		const fetchKey = [
			user.uid,
			completedHistorySummaries.map((c) => c.id).join(","),
			openJobsForSuggestions.map((j) => j.id).join(",")
		].join("|");
		if (!forceRefresh && lastSuggestedFetchKeyRef.current === fetchKey && suggestedPicks.length > 0) return;
		lastSuggestedFetchKeyRef.current = fetchKey;
		setSuggestedLoading(true);
		setSuggestedError("");
		try {
			const resp = await fetch("/api/kaam-ai/suggest-jobs", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					completedJobs: completedHistorySummaries.map((c) => ({
						id: c.id,
						title: c.title,
						trade: c.tradeLabelEn,
						area: c.area,
						city: c.city,
						settledPricePkr: c.settledPricePkr,
						scopeItems: c.scopeItems
					})),
					openJobs: openJobsForSuggestions.map((j) => ({
						id: j.id,
						title: j.title,
						trade: j.tradeLabelEn,
						area: j.area,
						city: j.city,
						offeredPricePkr: j.offeredPrice,
						urgency: j.urgency,
						description: j.description,
						scopeItems: j.scopeItems.slice(0, 4)
					})),
					workerProfile: effectiveWorkerProfile ? {
						workerTitle: effectiveWorkerProfile.workerTitle,
						trades: effectiveWorkerProfile.trades,
						skillsSummary: effectiveWorkerProfile.bio,
						city: effectiveWorkerProfile.city || city,
						area: effectiveWorkerProfile.area || area,
						baseRate: effectiveWorkerProfile.baseRate
					} : {
						city,
						area
					}
				})
			});
			const parsed = await parseApiJsonResponse(resp, "Kaam AI Job Matcher");
			if (!parsed.ok || !parsed.data) throw new Error(parsed.errorMessage || "Unable to generate history-matched suggestions right now.");
			const json = parsed.data;
			const curated = selectSuggestedForYouJobs(openJobsForSuggestions, Array.isArray(json.suggestions) ? json.suggestions : []);
			setSuggestedPicks(curated);
		} catch (err) {
			lastSuggestedFetchKeyRef.current = "";
			setSuggestedError(err instanceof Error ? err.message : "Unable to generate Suggested for You picks right now.");
		} finally {
			setSuggestedLoading(false);
		}
	};
	useEffect(() => {
		if (assistantMode !== "worker_search") return;
		if (!user || completedHistorySummaries.length === 0 || openJobsForSuggestions.length === 0) return;
		const fetchKey = [
			user.uid,
			completedHistorySummaries.map((c) => c.id).join(","),
			openJobsForSuggestions.map((j) => j.id).join(",")
		].join("|");
		if (lastSuggestedFetchKeyRef.current !== fetchKey) fetchSuggestedForYou(false);
	}, [
		assistantMode,
		user,
		completedHistorySummaries,
		openJobsForSuggestions
	]);
	useEffect(() => {
		if (!userAccount) return;
		if (userAccount.phone && userAccount.phone !== lastAutoPhoneRef.current) {
			lastAutoPhoneRef.current = userAccount.phone;
			setContactPhone((prev) => prev || userAccount.phone || "");
		}
		const fallbackAddr = userAccount.address || userAccount.defaultArea || "";
		if (fallbackAddr && fallbackAddr !== lastAutoAddressRef.current) {
			lastAutoAddressRef.current = fallbackAddr;
			setContactAddress((prev) => prev || fallbackAddr);
		}
	}, [userAccount]);
	useEffect(() => {
		const el = scrollContainerRef.current;
		if (!el) return;
		const raf = window.requestAnimationFrame(() => {
			el.scrollTop = el.scrollHeight;
		});
		return () => window.cancelAnimationFrame(raf);
	}, [
		messages,
		streamingText,
		sending,
		statusStep,
		dispatchPhase
	]);
	const handleReset = () => {
		geminiHistoryRef.current = [];
		confirmedForSessionRef.current = false;
		setMessages([]);
		setStreamingText("");
		setInputText("");
		setErrorText("");
		setStatusStep("");
		setDispatchPhase("idle");
		setAuthNeededPrompt(false);
		setAuthPromptPurpose("customer_post");
		setContactNeededPrompt(false);
		setSafetyAlert(null);
		setPostedOutcome(null);
		setAssistantMode("customer");
		setWorkerSearchPerformed(false);
		setWorkerSearchMeta(null);
	};
	const executeToolCall = async (call, latestActionLog, stateTracker) => {
		if (call.name === "find_open_jobs_for_worker") {
			setAssistantMode("worker_search");
			if (!user) {
				setAuthPromptPurpose("worker_jobs");
				setAuthNeededPrompt(true);
				stateTracker.latestMatchedJobs = void 0;
				stateTracker.latestSuggestedJobs = void 0;
				stateTracker.latestWorkerEmptyMeta = null;
				return {
					ok: false,
					authRequired: true,
					matchedCount: 0,
					jobs: [],
					message: "User is not signed in. Politely ask them to sign in using the Sign In button below so live posted jobs can be retrieved."
				};
			}
			setStatusStep("Analyzing your skills & completed jobs...");
			let liveJobs = effectiveOpenJobs;
			if (liveJobs.length === 0) try {
				liveJobs = await fetchOpenJobsSnapshot();
			} catch {
				liveJobs = [];
			}
			const result = findMatchingOpenJobsForWorker(liveJobs, {
				trade: call.args.trade,
				trades: Array.isArray(call.args.trades) ? call.args.trades : void 0,
				workerProfileTrades: effectiveWorkerProfile?.trades,
				workerProfileSkills: effectiveWorkerProfile ? {
					workerTitle: effectiveWorkerProfile.workerTitle,
					bio: effectiveWorkerProfile.bio,
					primaryTrade: effectiveWorkerProfile.primaryTrade,
					baseRate: effectiveWorkerProfile.baseRate,
					experienceYears: effectiveWorkerProfile.experienceYears
				} : void 0,
				city: call.args.city,
				area: call.args.area,
				preferredCity: effectiveWorkerProfile?.city || city || "Lahore",
				preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || "",
				keyword: call.args.keyword,
				includeAllOpen: call.args.includeAllOpen,
				currentUserId: user.uid,
				limit: 20
			});
			const historyFallback = findHistoryMatchedOpenJobsForWorker(liveJobs, completedHistoryJobs, {
				currentUserId: user.uid,
				preferredCity: effectiveWorkerProfile?.city || city || "Lahore",
				preferredArea: effectiveWorkerProfile?.area || area || userAccount?.defaultArea || "",
				limit: 4
			});
			setWorkerSearchPerformed(true);
			stateTracker.latestMatchedJobs = result.matchedJobs;
			stateTracker.latestSuggestedJobs = historyFallback.length > 0 ? historyFallback : void 0;
			stateTracker.latestWorkerEmptyMeta = result.matchedJobs.length === 0 ? { otherCityCount: result.otherCityCount } : null;
			setWorkerSearchMeta({
				otherCityCount: result.otherCityCount,
				appliedCity: result.appliedCity,
				appliedTrades: result.appliedTrades
			});
			setAuthNeededPrompt(false);
			latestActionLog.push(`Matched ${result.matchedJobs.length} open job${result.matchedJobs.length === 1 ? "" : "s"}${result.appliedCity ? ` in ${result.appliedCity}` : ""}`);
			return {
				ok: true,
				totalOpenScanned: result.totalOpenScanned,
				matchedCount: result.matchedJobs.length,
				otherCityCount: result.otherCityCount,
				appliedTrades: result.appliedTrades,
				appliedCity: result.appliedCity || "All cities",
				hasWorkerProfile: Boolean(effectiveWorkerProfile),
				completedJobHistory: completedHistorySummaries.map((c) => ({
					id: c.id,
					title: c.title,
					trade: c.tradeLabelEn,
					city: c.city,
					area: c.area,
					settledPricePkr: c.settledPricePkr,
					scopeItems: c.scopeItems
				})),
				jobs: result.matchedJobs.map((job) => ({
					id: job.id,
					title: job.title,
					trade: job.tradeLabelEn,
					city: job.city,
					area: job.area,
					offeredPricePkr: job.offeredPrice,
					urgency: job.urgency,
					scheduledFor: job.scheduledFor,
					scopeItems: job.scopeItems.slice(0, 4),
					description: job.description,
					isDirectToMe: job.isDirectToMe,
					customerName: job.customerName,
					skillMatchReasons: job.skillMatchReasons
				}))
			};
		}
		if (call.name === "curate_worker_job_matches") {
			const selectedIds = Array.isArray(call.args.selectedJobIds) ? call.args.selectedJobIds.filter((id) => typeof id === "string") : [];
			const currentCandidates = stateTracker.latestMatchedJobs || [];
			const curated = selectDiscoveredJobsForPresentation(currentCandidates, selectedIds);
			stateTracker.latestMatchedJobs = curated;
			const rawSuggested = Array.isArray(call.args.suggestedForYou) ? call.args.suggestedForYou.filter((item) => item && typeof item.jobId === "string").map((item) => ({
				jobId: String(item.jobId),
				similarPastJobTitle: typeof item.similarPastJobTitle === "string" ? item.similarPastJobTitle : void 0,
				reason: typeof item.reason === "string" ? item.reason : void 0,
				matchConfidence: typeof item.matchConfidence === "string" ? item.matchConfidence : void 0
			})) : [];
			if (rawSuggested.length > 0 && completedHistoryJobs.length > 0) {
				const suggested = selectSuggestedForYouJobs(currentCandidates, rawSuggested);
				if (suggested.length > 0) stateTracker.latestSuggestedJobs = suggested;
			}
			return {
				ok: true,
				curatedCount: curated.length,
				selectedJobIds: curated.map((j) => j.id),
				suggestedForYouCount: stateTracker.latestSuggestedJobs?.length || 0
			};
		}
		if (call.name === "get_trade_pricing") {
			const trade = normalizeKaamAiTrade(call.args.trade);
			if (!trade) return {
				ok: false,
				supported: false,
				supportedTrades: [
					"plumber",
					"electrician",
					"carpenter",
					"cleaner",
					"ac_repair"
				],
				message: "Requested service does not fit plumber, electrician, carpenter, cleaner, or AC technician."
			};
			const pricing = getKaamAiTradePricing(trade, Number(call.args.scopeCount || 1));
			const queryCity = sanitizeText(typeof call.args.city === "string" && call.args.city.trim() ? call.args.city : city || "", 60);
			const queryArea = sanitizeText(typeof call.args.area === "string" && call.args.area.trim() ? call.args.area : area || "", 100);
			const currentMatches = findEligibleWorkersForKaamAi(workers, {
				trade,
				city: queryCity,
				area: queryArea,
				excludeUserId: user?.uid,
				reviews
			});
			return {
				ok: true,
				supported: true,
				...pricing,
				checkedCity: queryCity || "All cities",
				checkedArea: queryArea || "All areas",
				availableWorkersMatchingCount: currentMatches.length
			};
		}
		if (call.name === "create_job") {
			setAssistantMode("customer");
			if (stateTracker.lastCreatedJobId) return {
				ok: true,
				alreadyCreated: true,
				jobId: stateTracker.lastCreatedJobId
			};
			if (!confirmedForSessionRef.current || call.args.userConfirmed !== true) return {
				ok: false,
				error: "Customer confirmation is required before posting. Present a concise job summary with PKR offer and ask the customer to confirm first."
			};
			if (!user || !user.emailVerified) {
				setAuthPromptPurpose("customer_post");
				setAuthNeededPrompt(true);
				return {
					ok: false,
					authRequired: true,
					error: "Customer is not signed in with a verified account. Ask them to sign in using the button below, then confirm again."
				};
			}
			const cleanPhone = sanitizeText(contactPhone || userAccount?.phone || "", 30);
			const cleanAddress = sanitizeText(contactAddress || userAccount?.address || userAccount?.defaultArea || "", 200);
			if (cleanPhone.length < 5 || cleanAddress.length < 2) {
				setContactNeededPrompt(true);
				return {
					ok: false,
					contactRequired: true,
					error: "Customer phone number (min 5 digits) and house/street address (min 2 chars) are needed for private worker dispatch after bid acceptance. Ask customer to fill the contact box below and click Confirm & Post."
				};
			}
			const parsedArgs = sanitizeCreateJobArgs(call.args, {
				defaultCity: city || "Lahore",
				defaultArea: area || userAccount?.defaultArea || ""
			});
			if (!parsedArgs.ok) return {
				ok: false,
				error: parsedArgs.error
			};
			setDispatchPhase("creating");
			setStatusStep("Posting your confirmed job...");
			const jobId = await createServiceJob({
				customerId: user.uid,
				customerName: userAccount?.displayName || user.displayName || user.email?.split("@")[0] || "Customer",
				serviceType: parsedArgs.value.trade,
				title: parsedArgs.value.title,
				scopeItems: parsedArgs.value.scopeItems,
				description: parsedArgs.value.description,
				city: parsedArgs.value.city,
				area: parsedArgs.value.area,
				urgency: parsedArgs.value.urgency,
				scheduledFor: parsedArgs.value.scheduledFor,
				offeredPrice: parsedArgs.value.offeredPricePkr,
				address: cleanAddress,
				phone: cleanPhone,
				contactNotes: "Posted via Kaam AI assistant",
				siteAccessConfirmed: true,
				equipmentReadyConfirmed: true,
				readinessNote: "Confirmed with Kaam AI assistant"
			});
			stateTracker.lastCreatedJobId = jobId;
			setContactNeededPrompt(false);
			setAuthNeededPrompt(false);
			onJobCreated(jobId);
			latestActionLog.push(`Posted job (${parsedArgs.value.title} · ${formatCurrencyRs(parsedArgs.value.offeredPricePkr)})`);
			setPostedOutcome({
				jobId,
				title: parsedArgs.value.title,
				city: parsedArgs.value.city,
				area: parsedArgs.value.area,
				offeredPricePkr: parsedArgs.value.offeredPricePkr,
				notifiedCount: 0,
				matchedWorkers: [],
				deliveryMode: "live_feed"
			});
			return {
				ok: true,
				jobId,
				trade: parsedArgs.value.trade,
				title: parsedArgs.value.title,
				city: parsedArgs.value.city,
				area: parsedArgs.value.area,
				urgency: parsedArgs.value.urgency,
				offeredPricePkr: parsedArgs.value.offeredPricePkr
			};
		}
		if (call.name === "find_eligible_workers") {
			const trade = normalizeKaamAiTrade(call.args.trade);
			if (!trade) return {
				ok: false,
				count: 0,
				workers: [],
				error: "Unsupported trade for worker matching."
			};
			const queryCity = sanitizeText(typeof call.args.city === "string" && call.args.city.trim() ? call.args.city : city || "Lahore", 60);
			const queryArea = sanitizeText(typeof call.args.area === "string" && call.args.area.trim() ? call.args.area : area || "", 100);
			setDispatchPhase("matching");
			setStatusStep("Matching nearby eligible workers...");
			let liveWorkers = workers;
			if (liveWorkers.length === 0) try {
				const fetched = await fetchAvailableWorkersSnapshot();
				if (fetched.length > 0) liveWorkers = fetched;
			} catch {}
			const matched = findEligibleWorkersForKaamAi(liveWorkers, {
				trade,
				city: queryCity,
				area: queryArea,
				excludeUserId: user?.uid,
				reviews,
				limit: 20
			});
			stateTracker.lastMatchedWorkers = matched;
			latestActionLog.push(`Found ${matched.length} eligible worker${matched.length === 1 ? "" : "s"}`);
			return {
				ok: true,
				trade,
				city: queryCity,
				area: queryArea,
				count: matched.length,
				workers: matched.map((w) => ({
					uid: w.uid,
					displayName: w.displayName,
					workerTitle: w.workerTitle,
					area: w.area,
					city: w.city,
					baseRatePkr: w.baseRate,
					isVerified: w.isVerified
				}))
			};
		}
		if (call.name === "notify_workers") {
			const rawJobId = typeof call.args.jobId === "string" && call.args.jobId.trim() ? call.args.jobId.trim() : stateTracker.lastCreatedJobId;
			if (!rawJobId) return {
				ok: false,
				notifiedCount: 0,
				error: "Cannot notify workers before create_job returns a valid jobId."
			};
			if (!user || !user.emailVerified) return {
				ok: false,
				notifiedCount: 0,
				error: "Sign in with a verified account to notify workers."
			};
			const rawWorkerIds = Array.isArray(call.args.workerIds) ? call.args.workerIds.filter((id) => typeof id === "string" && id.trim().length > 0) : [];
			const fallbackMatchedIds = stateTracker.lastMatchedWorkers.map((w) => w.uid);
			const validIds = (rawWorkerIds.length > 0 ? rawWorkerIds : fallbackMatchedIds).slice(0, 25);
			setDispatchPhase("notifying");
			if (validIds.length === 0) {
				latestActionLog.push("0 matching workers online right now — listed on open board");
				setPostedOutcome((prev) => prev ? {
					...prev,
					notifiedCount: 0,
					matchedWorkers: stateTracker.lastMatchedWorkers
				} : prev);
				setDispatchPhase("done");
				return {
					ok: true,
					jobId: rawJobId,
					notifiedCount: 0,
					deliveryMode: "open_board_only",
					message: "No matching workers were online in that trade/city right now. Job is live on the open marketplace board for incoming workers."
				};
			}
			setStatusStep(`Notifying ${validIds.length} matched worker${validIds.length === 1 ? "" : "s"}...`);
			const idToken = await user.getIdToken();
			const resp = await fetch("/api/kaam-ai/notify-workers", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`
				},
				body: JSON.stringify({
					jobId: rawJobId,
					workerIds: validIds,
					summary: typeof call.args.summary === "string" ? call.args.summary : ""
				})
			});
			const parsedNotify = await parseApiJsonResponse(resp, "Kaam AI Worker Notify");
			if (!parsedNotify.ok || !parsedNotify.data) return {
				ok: false,
				jobId: rawJobId,
				notifiedCount: 0,
				error: parsedNotify.errorMessage || "Worker notification dispatch failed."
			};
			const data = parsedNotify.data;
			const count = typeof data.notifiedCount === "number" ? data.notifiedCount : validIds.length;
			latestActionLog.push(`Notified ${count} worker${count === 1 ? "" : "s"}${data.fcmSuccessCount ? ` (${data.fcmSuccessCount} push alerts)` : ""}`);
			setPostedOutcome((prev) => prev ? {
				...prev,
				notifiedCount: count,
				matchedWorkers: stateTracker.lastMatchedWorkers,
				deliveryMode: data.deliveryMode || "live_feed"
			} : prev);
			setDispatchPhase("done");
			return {
				ok: true,
				jobId: rawJobId,
				notifiedCount: count,
				fcmSuccessCount: data.fcmSuccessCount || 0,
				deliveryMode: data.deliveryMode || "live_feed"
			};
		}
		return {
			ok: false,
			error: `Unknown tool: ${call.name}`
		};
	};
	const runConversationTurn = async (userPromptText, initialStatus, turnModeOverride) => {
		setErrorText("");
		setExpanded(true);
		setStreamingText("");
		setSending(true);
		setStatusStep(initialStatus);
		const activeDiscoveryMode = turnModeOverride ?? (assistantMode === "worker_search" || isWorkerJobSeekingText(userPromptText) ? "worker_discovery" : "auto");
		const workingHistory = [...geminiHistoryRef.current, {
			role: "user",
			parts: [{ text: userPromptText }]
		}];
		const actionLog = [];
		const stateTracker = {
			lastCreatedJobId: postedOutcome?.jobId || "",
			lastMatchedWorkers: []
		};
		try {
			for (let step = 0; step < 6; step += 1) {
				setStreamingText("");
				const payload = await fetchKaamAiTurn({
					contents: workingHistory,
					userContext: {
						defaultCity: city || "Lahore",
						defaultArea: area || userAccount?.defaultArea || "",
						signedIn: Boolean(user),
						catalogContext: catalogSnapshot,
						workerContext: workerContextSnapshot,
						discoveryMode: activeDiscoveryMode
					},
					onDelta: (partialText) => {
						setStreamingText(partialText);
					},
					onRetryStatus: (statusMessage) => {
						setStreamingText("");
						setStatusStep(statusMessage);
					}
				});
				setStreamingText("");
				if (payload.assistantContent) workingHistory.push(payload.assistantContent);
				else if (payload.replyText) workingHistory.push({
					role: "model",
					parts: [{ text: payload.replyText }]
				});
				const calls = payload.functionCalls || [];
				if (calls.length === 0) {
					geminiHistoryRef.current = workingHistory;
					const finalText = (payload.replyText || "").trim();
					const hasWorkerCards = Array.isArray(stateTracker.latestMatchedJobs) || Array.isArray(stateTracker.latestSuggestedJobs) || Boolean(stateTracker.latestWorkerEmptyMeta);
					if (finalText || actionLog.length > 0 || hasWorkerCards) setMessages((prev) => [...prev, {
						id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
						role: "assistant",
						text: finalText || "Here are the active jobs matching your profile:",
						actions: actionLog.length > 0 ? [...actionLog] : void 0,
						matchedJobs: stateTracker.latestMatchedJobs,
						suggestedJobs: stateTracker.latestSuggestedJobs,
						workerEmptyMeta: stateTracker.latestWorkerEmptyMeta ?? null
					}]);
					setSending(false);
					setStatusStep("");
					return;
				}
				const responseParts = [];
				for (const call of calls) {
					const toolResult = await executeToolCall(call, actionLog, stateTracker);
					responseParts.push({ functionResponse: {
						id: call.id || void 0,
						name: call.name,
						response: toolResult
					} });
				}
				workingHistory.push({
					role: "user",
					parts: responseParts
				});
			}
			geminiHistoryRef.current = workingHistory;
			setStreamingText("");
			setSending(false);
			setStatusStep("");
		} catch (err) {
			setErrorText(err instanceof Error ? err.message : "Unable to reach Kaam AI right now. Please try again.");
			setStreamingText("");
			setSending(false);
			setStatusStep("");
		}
	};
	const sendMessageToKaamAi = async (rawMessage, options) => {
		const cleanMsg = sanitizeText(rawMessage, 600);
		if (!cleanMsg || sending) return;
		const hazard = detectKaamAiSafetyHazard(cleanMsg);
		if (hazard.hasHazard) setSafetyAlert(hazard);
		const entersWorkerDiscovery = Boolean(options?.forceWorkerDiscovery) || isWorkerJobSeekingText(cleanMsg) || assistantMode === "worker_search" && !options?.explicitConfirmClick;
		if (entersWorkerDiscovery) setAssistantMode("worker_search");
		else if (options?.explicitConfirmClick) setAssistantMode("customer");
		const hadAssistantSummary = messages.some((m) => m.role === "assistant");
		if (options?.explicitConfirmClick || hadAssistantSummary && !entersWorkerDiscovery && isExplicitUserConfirmation(cleanMsg)) confirmedForSessionRef.current = true;
		const userMsg = {
			id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			role: "user",
			text: cleanMsg
		};
		setMessages((prev) => [...prev, userMsg]);
		setInputText("");
		await runConversationTurn(cleanMsg, entersWorkerDiscovery ? "Analyzing skills & active jobs..." : "Understanding your request...", entersWorkerDiscovery ? "worker_discovery" : "auto");
	};
	const handleRetryLastTurn = async () => {
		if (sending) return;
		const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
		if (!lastUserMsg) return;
		await runConversationTurn(lastUserMsg.text, "Retrying your request...");
	};
	const handleFormSubmit = (e) => {
		e.preventDefault();
		sendMessageToKaamAi(inputText);
	};
	const lastAssistantMsg = useMemo(() => {
		for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i].role === "assistant") return messages[i].text;
		return "";
	}, [messages]);
	const quickReplies = useMemo(() => pickQuickReplySuggestions({
		lastAssistantText: lastAssistantMsg,
		hasPostedOutcome: Boolean(postedOutcome),
		sending,
		isWorkerSearchMode: assistantMode === "worker_search" || workerSearchPerformed
	}), [
		lastAssistantMsg,
		postedOutcome,
		sending,
		assistantMode,
		workerSearchPerformed
	]);
	const canShowConfirmButton = messages.some((m) => m.role === "assistant") && assistantMode !== "worker_search" && !workerSearchPerformed && !postedOutcome && !sending;
	const handleOpenWorkerJob = (jobId) => {
		if (onFocusWorkerJob) {
			onFocusWorkerJob(jobId);
			return;
		}
		onFocusJob(jobId);
	};
	return /* @__PURE__ */ jsxDEV("section", {
		id: "kaam-ai-assistant",
		"data-testid": "kaam-ai-assistant",
		"aria-label": "Kaam AI Job Assistant",
		className: "scroll-mt-20 bg-white border border-slate-200 rounded-2xl overflow-hidden",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF9]",
			children: [isDedicatedPage ? /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1345,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1344,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-sm font-bold text-slate-900",
					children: "Chat Assistant · English, Roman Urdu & Urdu"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1348,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-[11px] text-slate-500",
					children: "Customers: post & notify workers · Workers: find open posted jobs matching your trade"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1351,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1347,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 1343,
				columnNumber: 11
			}, this) : /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ jsxDEV(Bot, { className: "w-5 h-5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1359,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1358,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h2", {
					className: "text-base font-bold text-slate-900 flex flex-wrap items-baseline gap-2",
					children: [
						/* @__PURE__ */ jsxDEV("span", { children: "Kaam AI" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1363,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "font-urdu text-teal-800",
							children: "کام اے آئی"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1364,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-medium text-slate-500",
							children: "· Customer & Worker AI"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1365,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1362,
					columnNumber: 15
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-xs text-slate-600 mt-0.5",
					children: "Customers can quote & post jobs; Workers can ask to view all matching open jobs to perform."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1367,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1361,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 1357,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center gap-2 max-w-full",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						role: "group",
						"aria-label": "Kaam AI mode",
						className: "inline-flex flex-wrap items-center p-0.5 rounded-xl bg-white border border-slate-200 text-xs max-w-full",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: sending,
							"data-testid": "kaam-ai-mode-customer",
							"aria-pressed": assistantMode === "customer",
							onClick: () => setAssistantMode("customer"),
							className: `px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${assistantMode === "customer" ? "bg-teal-700 text-white" : "text-slate-600 hover:text-slate-900"}`,
							children: "Book Service"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1381,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: sending,
							"data-testid": "kaam-ai-mode-worker",
							"aria-pressed": assistantMode === "worker_search",
							onClick: () => setAssistantMode("worker_search"),
							className: `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${assistantMode === "worker_search" ? "bg-amber-700 text-white" : "text-slate-600 hover:text-slate-900"}`,
							children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3 h-3 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1407,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", { children: "Worker Discovery Mode" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1408,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1395,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1376,
						columnNumber: 11
					}, this),
					messages.length > 0 && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: handleReset,
						disabled: sending,
						className: "inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 disabled:opacity-50",
						children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1418,
							columnNumber: 15
						}, this), "New Chat"]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1412,
						columnNumber: 13
					}, this),
					!isDedicatedPage && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setExpanded((prev) => !prev),
						className: "px-3 py-2 min-h-[38px] rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0",
						children: expanded ? "Collapse" : "Open Kaam AI"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1423,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 1374,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 1341,
			columnNumber: 7
		}, this), expanded && /* @__PURE__ */ jsxDEV("div", {
			className: "p-4 sm:p-5 space-y-4",
			children: [
				assistantMode === "worker_search" && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "kaam-ai-worker-discovery-banner",
					className: "rounded-xl border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-amber-800 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1442,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [
							/* @__PURE__ */ jsxDEV("strong", {
								className: "font-bold",
								children: "Worker Discovery Mode active:"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1444,
								columnNumber: 19
							}, this),
							" ",
							effectiveWorkerProfile ? `Matching active postings against your ${effectiveWorkerProfile.workerTitle || effectiveWorkerProfile.primaryTrade} skills in ${effectiveWorkerProfile.city || city}.` : "Tell Kaam AI your trade or skills to filter matching active jobs in chat."
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1443,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1441,
						columnNumber: 15
					}, this), messages.length === 0 && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled: sending,
						onClick: () => void sendMessageToKaamAi(effectiveWorkerProfile ? `Analyze my ${effectiveWorkerProfile.workerTitle || effectiveWorkerProfile.primaryTrade} profile skills and completed job history to find matching active jobs.` : "I am looking for open jobs matching my skills.", { forceWorkerDiscovery: true }),
						className: "px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold whitespace-nowrap transition-colors",
						children: "Scan Matching Jobs"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1451,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1437,
					columnNumber: 13
				}, this),
				assistantMode === "worker_search" && /* @__PURE__ */ jsxDEV("section", {
					"data-testid": "kaam-ai-suggested-for-you",
					className: "rounded-2xl border border-teal-200 bg-teal-50/40 p-3.5 sm:p-4 space-y-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-teal-800 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1478,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("h3", {
								className: "text-xs sm:text-sm font-bold text-slate-900",
								children: "Suggested for You"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1480,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] text-slate-600",
								children: "Gemini matches your completed job history with similar active listings"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1483,
								columnNumber: 21
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1479,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1477,
							columnNumber: 17
						}, this), user && completedHistorySummaries.length > 0 && openJobsForSuggestions.length > 0 && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: suggestedLoading,
							"data-testid": "kaam-ai-refresh-suggestions",
							onClick: () => void fetchSuggestedForYou(true),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 hover:border-teal-700 text-xs font-semibold text-teal-900 whitespace-nowrap disabled:opacity-50 transition-colors",
							children: [/* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-3.5 h-3.5 ${suggestedLoading ? "animate-spin" : ""}` }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1496,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("span", { children: suggestedLoading ? "Matching..." : "Refresh Suggestions" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1499,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1489,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1476,
						columnNumber: 15
					}, this), !user ? /* @__PURE__ */ jsxDEV("div", {
						className: "rounded-xl bg-white border border-slate-200 px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "flex items-start gap-2 text-slate-700",
							children: [/* @__PURE__ */ jsxDEV(History, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1507,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("span", { children: "Sign in with your worker account so Kaam AI can cross-reference your past completed jobs with newly posted customer tasks." }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1508,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1506,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onRequireLogin,
							className: "px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto",
							children: "Sign In"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1513,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1505,
						columnNumber: 17
					}, this) : completedHistorySummaries.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs text-slate-600 flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(History, { className: "w-4 h-4 text-slate-400 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1523,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "No completed jobs recorded on your account yet. Complete your first Kaam job to unlock history-matched suggestions here, or ask Kaam AI above to match by your profile skills." }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1524,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1522,
						columnNumber: 17
					}, this) : suggestedLoading ? /* @__PURE__ */ jsxDEV("div", {
						className: "rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs font-semibold text-teal-900 inline-flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-4 h-4 animate-spin text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1532,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [
							"Cross-referencing your ",
							completedHistorySummaries.length,
							" completed job",
							completedHistorySummaries.length === 1 ? "" : "s",
							" against active listings..."
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1533,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1531,
						columnNumber: 17
					}, this) : suggestedError ? /* @__PURE__ */ jsxDEV("div", {
						role: "alert",
						className: "rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-rose-900",
						children: [/* @__PURE__ */ jsxDEV("span", { children: suggestedError }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1543,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => void fetchSuggestedForYou(true),
							className: "px-3 py-1 rounded-lg bg-white border border-rose-300 font-semibold whitespace-nowrap shrink-0",
							children: "Retry"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1544,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1539,
						columnNumber: 17
					}, this) : suggestedPicks.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
						className: "rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-xs text-slate-600",
						children: openJobsForSuggestions.length === 0 ? "There are no active customer postings in the live feed right now to match against your completed history." : "No closely matching new postings were found for your completed job history right now. Tap Refresh Suggestions anytime as new requests arrive."
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1553,
						columnNumber: 17
					}, this) : renderSuggestedJobCards ? renderSuggestedJobCards(suggestedPicks) : /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-2.5",
						children: suggestedPicks.map((pick) => /* @__PURE__ */ jsxDEV("article", {
							"data-testid": `kaam-ai-suggested-job-${pick.job.id}`,
							className: "bg-white border border-teal-200 rounded-xl p-3 flex flex-col justify-between gap-2.5",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ jsxDEV("h4", {
											className: "text-xs font-bold text-slate-900 leading-snug",
											children: pick.job.title
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1570,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-xs font-extrabold font-mono tabular-nums text-teal-800 shrink-0",
											children: formatCurrencyRs(pick.job.offeredPrice)
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1573,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1569,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-500",
										children: [
											pick.job.tradeLabelEn,
											" · ",
											pick.job.area,
											", ",
											pick.job.city
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1577,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-teal-900 bg-teal-50/70 border border-teal-200/70 rounded-lg px-2 py-1",
										children: pick.reason
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1580,
										columnNumber: 25
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1568,
								columnNumber: 23
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "flex justify-end pt-1.5 border-t border-slate-100",
								children: /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									onClick: () => handleOpenWorkerJob(pick.job.id),
									className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ jsxDEV("span", { children: "View Details" }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1590,
										columnNumber: 27
									}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1591,
										columnNumber: 27
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1585,
									columnNumber: 25
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1584,
								columnNumber: 23
							}, this)]
						}, pick.job.id, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1563,
							columnNumber: 21
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1561,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1472,
					columnNumber: 13
				}, this),
				messages.length === 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-semibold text-slate-600",
						children: "Try a customer booking or worker discovery prompt:"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1604,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: starterPrompts.map((item) => /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => void sendMessageToKaamAi(item.prompt, { forceWorkerDiscovery: item.badgeTone === "worker" }),
							disabled: sending,
							className: `text-left p-3 rounded-xl border text-xs transition-colors ${item.badgeTone === "worker" ? "bg-amber-50/50 hover:bg-amber-50 border-amber-200 hover:border-amber-500" : "bg-[#FAFAF9] hover:bg-teal-50/60 border-slate-200 hover:border-teal-700"}`,
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: `inline-flex items-center gap-1.5 font-bold ${item.badgeTone === "worker" ? "text-amber-900" : "text-teal-800"}`,
								children: [item.badgeTone === "worker" && /* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1629,
									columnNumber: 55
								}, this), item.label]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1624,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("span", {
								dir: "auto",
								className: "block text-slate-700 mt-1 line-clamp-2 leading-relaxed",
								children: item.prompt
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1632,
								columnNumber: 21
							}, this)]
						}, item.label, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1609,
							columnNumber: 19
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1607,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1603,
					columnNumber: 13
				}, this),
				dispatchPhase !== "idle" && /* @__PURE__ */ jsxDEV("div", {
					"data-testid": "kaam-ai-dispatch-stepper",
					className: "grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs",
					children: [
						{
							key: "creating",
							num: "1",
							label: "Posting Job"
						},
						{
							key: "matching",
							num: "2",
							label: "Matching Workers"
						},
						{
							key: "notifying",
							num: "3",
							label: "Notifying Workers"
						}
					].map((stepItem, idx) => {
						const currentIdx = [
							"idle",
							"creating",
							"matching",
							"notifying",
							"done"
						].indexOf(dispatchPhase);
						const stepIdx = idx + 1;
						const isDone = currentIdx > stepIdx || dispatchPhase === "done";
						const isActive = currentIdx === stepIdx;
						return /* @__PURE__ */ jsxDEV("div", {
							className: `flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${isDone ? "bg-emerald-50 text-emerald-900 font-semibold" : isActive ? "bg-teal-50 text-teal-900 font-semibold" : "text-slate-500"}`,
							children: [isDone ? /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1669,
								columnNumber: 23
							}, this) : isActive ? /* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1671,
								columnNumber: 23
							}, this) : /* @__PURE__ */ jsxDEV("span", {
								className: "w-4 h-4 rounded-full border border-slate-300 text-[10px] flex items-center justify-center shrink-0 font-mono",
								children: stepItem.num
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1673,
								columnNumber: 23
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "truncate",
								children: stepItem.label
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1677,
								columnNumber: 21
							}, this)]
						}, stepItem.key, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1658,
							columnNumber: 19
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1643,
					columnNumber: 13
				}, this),
				safetyAlert?.hasHazard && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					className: "p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-950",
					children: [/* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1690,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("p", {
								className: "font-bold",
								children: "Urgent Safety Reminder"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1692,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", { children: safetyAlert.oneLineTipEn }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1693,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								dir: "rtl",
								className: "font-urdu text-rose-900",
								children: safetyAlert.oneLineTipUr
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1694,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1691,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1686,
					columnNumber: 13
				}, this),
				(isDedicatedPage || messages.length > 0 || streamingText) && /* @__PURE__ */ jsxDEV("div", {
					ref: scrollContainerRef,
					"data-testid": "kaam-ai-messages",
					className: `${isDedicatedPage ? "min-h-[140px] max-h-[500px]" : "max-h-[420px]"} overflow-y-auto space-y-3 pr-1`,
					children: [
						isDedicatedPage && messages.length === 0 && !streamingText && !sending && /* @__PURE__ */ jsxDEV("div", {
							className: "rounded-xl border border-dashed border-slate-200 bg-[#FAFAF9] px-4 py-5 text-xs text-slate-600 leading-relaxed",
							children: "Your conversation will appear here. Describe a household repair to post & notify workers, or tell Kaam AI what trade you work in (e.g. “I am looking for plumbing work”) to inspect all matching posted jobs."
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1711,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ jsxDEV(AnimatePresence, {
							initial: false,
							children: messages.map((msg) => /* @__PURE__ */ jsxDEV(motion.div, {
								layout: "position",
								"data-testid": `kaam-ai-message-${msg.role}`,
								initial: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									y: 14,
									scale: .985
								},
								animate: {
									opacity: 1,
									y: 0,
									scale: 1
								},
								exit: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									y: -8
								},
								transition: {
									duration: .24,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: `flex flex-col gap-2.5 ${msg.role === "user" ? "items-end" : "items-start"}`,
								children: [
									/* @__PURE__ */ jsxDEV("div", {
										className: `max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${msg.role === "user" ? "bg-teal-700 text-white" : "bg-[#FAFAF9] border border-slate-200 text-slate-800"}`,
										children: [/* @__PURE__ */ jsxDEV("div", {
											dir: "auto",
											className: "break-words font-normal space-y-1",
											children: renderCleanMessageText(msg.text)
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1740,
											columnNumber: 23
										}, this), msg.actions && msg.actions.length > 0 && /* @__PURE__ */ jsxDEV("div", {
											className: "pt-2 border-t border-slate-200/80 space-y-1",
											children: msg.actions.map((stepText, idx) => /* @__PURE__ */ jsxDEV("div", {
												className: "flex items-center gap-1.5 text-[11px] font-semibold text-teal-800",
												children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1750,
													columnNumber: 31
												}, this), /* @__PURE__ */ jsxDEV("span", { children: stepText }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1751,
													columnNumber: 31
												}, this)]
											}, `${msg.id}-act-${idx}`, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1746,
												columnNumber: 29
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1744,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1733,
										columnNumber: 21
									}, this),
									msg.role === "assistant" && Array.isArray(msg.matchedJobs) && msg.matchedJobs.length > 0 && (renderWorkerJobCards ? renderWorkerJobCards(msg.matchedJobs, {
										messageId: msg.id,
										emptyMeta: msg.workerEmptyMeta,
										suggestedJobs: msg.suggestedJobs
									}) : /* @__PURE__ */ jsxDEV("div", {
										"data-testid": "kaam-ai-worker-jobs",
										className: "w-full max-w-[96%] rounded-2xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-3",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-amber-800 shrink-0" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1774,
												columnNumber: 29
											}, this), /* @__PURE__ */ jsxDEV("h3", {
												className: "text-xs font-bold text-slate-900",
												children: [
													"Matching Active Jobs (",
													msg.matchedJobs.length,
													")"
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1775,
												columnNumber: 29
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1773,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-2.5",
											children: msg.matchedJobs.map((job) => /* @__PURE__ */ jsxDEV("article", {
												"data-testid": `kaam-ai-worker-job-${job.id}`,
												className: "bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between gap-2.5",
												children: [/* @__PURE__ */ jsxDEV("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ jsxDEV("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ jsxDEV("h4", {
															className: "text-xs font-bold text-slate-900 leading-snug",
															children: job.title
														}, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1788,
															columnNumber: 37
														}, this), /* @__PURE__ */ jsxDEV("span", {
															className: "text-xs font-extrabold font-mono-tabular text-teal-800 shrink-0",
															children: formatCurrencyRs(job.offeredPrice)
														}, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1791,
															columnNumber: 37
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 1787,
														columnNumber: 35
													}, this), /* @__PURE__ */ jsxDEV("p", {
														className: "text-[11px] text-slate-500",
														children: [
															job.tradeLabelEn,
															" · ",
															job.area,
															", ",
															job.city
														]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 1795,
														columnNumber: 35
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 1786,
													columnNumber: 33
												}, this), /* @__PURE__ */ jsxDEV("div", {
													className: "flex justify-end pt-1.5 border-t border-slate-100",
													children: /* @__PURE__ */ jsxDEV("button", {
														type: "button",
														onClick: () => handleOpenWorkerJob(job.id),
														className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap transition-colors",
														children: [/* @__PURE__ */ jsxDEV("span", { children: "View Details" }, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1805,
															columnNumber: 37
														}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 1806,
															columnNumber: 37
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 1800,
														columnNumber: 35
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1799,
													columnNumber: 33
												}, this)]
											}, job.id, true, {
												fileName: _jsxFileName$1,
												lineNumber: 1781,
												columnNumber: 31
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1779,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1769,
										columnNumber: 25
									}, this)),
									msg.role === "assistant" && Array.isArray(msg.matchedJobs) && msg.matchedJobs.length === 0 && !authNeededPrompt && /* @__PURE__ */ jsxDEV("div", {
										"data-testid": "kaam-ai-worker-jobs-empty",
										className: "w-full max-w-[96%] rounded-xl border border-slate-200 bg-[#FAFAF9] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",
										children: [/* @__PURE__ */ jsxDEV("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ jsxDEV("p", {
												className: "font-bold text-slate-900",
												children: "No open jobs matched that exact filter right now"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1824,
												columnNumber: 29
											}, this), /* @__PURE__ */ jsxDEV("p", {
												className: "text-slate-600",
												children: msg.workerEmptyMeta?.otherCityCount || workerSearchMeta?.otherCityCount ? `${msg.workerEmptyMeta?.otherCityCount ?? workerSearchMeta?.otherCityCount} matching open job${(msg.workerEmptyMeta?.otherCityCount ?? workerSearchMeta?.otherCityCount) === 1 ? " is" : "s are"} posted in other cities.` : "Try expanding to all cities or browsing every trade in Worker Mode."
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1827,
												columnNumber: 29
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1823,
											columnNumber: 27
										}, this), /* @__PURE__ */ jsxDEV("button", {
											type: "button",
											disabled: sending,
											onClick: () => void sendMessageToKaamAi("Show all open posted jobs across every trade and city.", { forceWorkerDiscovery: true }),
											className: "px-3 py-2 rounded-xl bg-white border border-slate-300 hover:border-teal-700 font-semibold text-slate-800 whitespace-nowrap shrink-0",
											children: "Show All Open Jobs"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1833,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1819,
										columnNumber: 25
									}, this)
								]
							}, msg.id, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1719,
								columnNumber: 19
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1717,
							columnNumber: 15
						}, this),
						sending && streamingText && /* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-start",
							children: /* @__PURE__ */ jsxDEV("div", {
								"data-testid": "kaam-ai-streaming-bubble",
								className: "max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-[#FAFAF9] border border-slate-200 text-slate-800",
								children: /* @__PURE__ */ jsxDEV("div", {
									dir: "auto",
									className: "break-words font-normal space-y-1",
									children: renderCleanMessageText(streamingText)
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1859,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1855,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1854,
							columnNumber: 17
						}, this),
						sending && !streamingText && /* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-start",
							children: /* @__PURE__ */ jsxDEV("div", {
								className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FAFAF9] border border-slate-200 text-xs font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1869,
									columnNumber: 21
								}, this), /* @__PURE__ */ jsxDEV("span", { children: statusStep || "Kaam AI is thinking..." }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1870,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1868,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1867,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1703,
					columnNumber: 13
				}, this),
				quickReplies.length > 0 && /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2 pt-0.5",
					children: quickReplies.map((chip) => /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => void sendMessageToKaamAi(chip.text, { explicitConfirmClick: Boolean(chip.isConfirm) }),
						className: `px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${chip.isConfirm ? "bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900" : "bg-[#FAFAF9] hover:bg-slate-100 border border-slate-300 text-slate-800"}`,
						children: chip.label
					}, chip.label, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1881,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 1879,
					columnNumber: 13
				}, this),
				authNeededPrompt && (authPromptPurpose === "worker_jobs" ? !user : !user || !user.emailVerified) && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950",
					children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold",
						children: authPromptPurpose === "worker_jobs" ? "Sign in required to view live posted customer jobs" : user && !user.emailVerified ? "Email verification required before posting" : "Sign in required to post your confirmed job"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1906,
						columnNumber: 19
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-amber-900 mt-0.5",
						children: authPromptPurpose === "worker_jobs" ? "Customer job postings are visible to signed-in Kaam members. Sign in or create a free account to see all open work and place bids." : "Your conversation is ready — sign in with a verified account so nearby workers can send real Rupee bids."
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1913,
						columnNumber: 19
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1905,
						columnNumber: 17
					}, this), !user && /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onRequireLogin,
							className: "px-3.5 py-2 min-h-[38px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap",
							children: "Sign In"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1921,
							columnNumber: 21
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: onRequireSignup,
							className: "px-3.5 py-2 min-h-[38px] rounded-xl bg-white border border-amber-300 text-amber-950 font-semibold whitespace-nowrap",
							children: "Create Account"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1928,
							columnNumber: 21
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1920,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1904,
					columnNumber: 15
				}, this),
				contactNeededPrompt && user && /* @__PURE__ */ jsxDEV("div", {
					className: "p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 space-y-3 text-xs",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "font-bold text-teal-950",
						children: "Private Contact Details (shared only after you accept a worker offer)"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1943,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxDEV("label", {
							className: "space-y-1 block",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(Phone, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1949,
									columnNumber: 21
								}, this), "Phone Number"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1948,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("input", {
								type: "tel",
								value: contactPhone,
								onChange: (e) => setContactPhone(e.target.value),
								placeholder: "0300-1234567",
								className: "w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1952,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1947,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("label", {
							className: "space-y-1 block",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 font-semibold text-slate-700",
								children: [/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1962,
									columnNumber: 21
								}, this), "House / Street Reference"]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1961,
								columnNumber: 19
							}, this), /* @__PURE__ */ jsxDEV("input", {
								type: "text",
								value: contactAddress,
								onChange: (e) => setContactAddress(e.target.value),
								placeholder: "e.g. House 14, Street 3, Block K",
								className: "w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-teal-700"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1965,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1960,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1946,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1942,
					columnNumber: 13
				}, this),
				postedOutcome && /* @__PURE__ */ jsxDEV(motion.div, {
					initial: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						y: 12
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .24,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					"data-testid": "kaam-ai-posted-outcome",
					className: "p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-900 font-mono tabular-nums",
								children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-emerald-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1988,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: ["Job Posted Live · ", formatCurrencyRs(postedOutcome.offeredPricePkr)] }, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1989,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1987,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-sm font-bold text-slate-900",
								children: postedOutcome.title
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1991,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs text-slate-700 inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsxDEV(Users, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1993,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("span", { children: [
									postedOutcome.area,
									", ",
									postedOutcome.city,
									" ·",
									" ",
									/* @__PURE__ */ jsxDEV("strong", { children: postedOutcome.notifiedCount }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1996,
										columnNumber: 21
									}, this),
									" eligible worker",
									postedOutcome.notifiedCount === 1 ? "" : "s",
									" notified"
								] }, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1994,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1992,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1986,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => onFocusJob(postedOutcome.jobId),
						className: "inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0",
						children: [isDedicatedPage ? "Track Bids in Marketplace" : "Track Bids Below", /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 2007,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 2001,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1979,
					columnNumber: 13
				}, this),
				errorText && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					"data-testid": "kaam-ai-error",
					className: "p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-xs text-rose-900",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ jsxDEV(TriangleAlert, { className: "w-4 h-4 text-rose-700 shrink-0 mt-0.5" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 2020,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("span", { children: errorText }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 2021,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 2019,
						columnNumber: 15
					}, this), messages.some((m) => m.role === "user") && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => void handleRetryLastTurn(),
						disabled: sending,
						className: "px-3 py-1.5 min-h-[32px] rounded-lg bg-white border border-rose-300 hover:bg-rose-100 text-rose-900 font-semibold whitespace-nowrap shrink-0 disabled:opacity-50",
						children: "Retry"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 2024,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 2014,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("form", {
					onSubmit: handleFormSubmit,
					className: "flex flex-col sm:flex-row gap-2.5",
					children: [/* @__PURE__ */ jsxDEV("input", {
						type: "text",
						dir: "auto",
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						disabled: sending,
						placeholder: "Write in Urdu, Roman Urdu, or English (e.g. 'Tap leaking in Gulberg' or 'I am a plumber looking for work')...",
						"aria-label": "Message Kaam AI assistant",
						className: "flex-1 min-h-[44px] px-4 py-2.5 text-sm bg-[#FAFAF9] border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:border-teal-700 disabled:opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 2038,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [canShowConfirmButton && /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							"data-testid": "kaam-ai-confirm-post",
							onClick: () => void sendMessageToKaamAi("Yes, I confirm this summary. Please post the job and notify eligible workers.", { explicitConfirmClick: true }),
							className: "inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
							children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 2061,
								columnNumber: 19
							}, this), "Confirm & Post Job"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 2050,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: sending || inputText.trim().length < 2,
							className: "inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors",
							children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 2070,
								columnNumber: 17
							}, this), submitButtonLabel]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 2065,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 2048,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 2037,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 1435,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 1334,
		columnNumber: 5
	}, this);
}
// src/pages/KaamAI.tsx
var _jsxFileName = "/app/applet/src/pages/KaamAI.tsx";
var CITY_OPTIONS = Array.from(new Set(NEIGHBORHOOD_ANCHORS.map((anchor) => anchor.city)));
var AI_SUPPORTED_TRADES = [
	"plumber",
	"electrician",
	"carpenter",
	"cleaner",
	"ac_repair"
];
function KaamAI({ initialCity = "Lahore", initialArea = "", navigate }) {
	const { user, userAccount, authReady, workerProfile, workerOpenJobs, workerAssignedJobs } = useAuth();
	const { language } = useLanguage();
	const prefersReducedMotion = useReducedMotion();
	const completedWorkerJobs = useMemo(() => (workerAssignedJobs || []).filter((job) => job.status === "completed"), [workerAssignedJobs]);
	const [city, setCity] = useState(initialCity || "Lahore");
	const [area, setArea] = useState(initialArea || "");
	const [workers, setWorkers] = useState([]);
	const [reviews, setReviews] = useState([]);
	const [openJobs, setOpenJobs] = useState([]);
	const [loadingDirectory, setLoadingDirectory] = useState(false);
	useEffect(() => {
		if (initialCity) setCity(initialCity);
	}, [initialCity]);
	useEffect(() => {
		if (initialArea) setArea(initialArea);
	}, [initialArea]);
	useEffect(() => {
		if (!authReady) return;
		let active = true;
		setLoadingDirectory(true);
		const unsubWorkers = subscribeMarketplaceWorkers((rows) => {
			if (!active) return;
			setWorkers(rows);
			setLoadingDirectory(false);
		}, () => {
			if (!active) return;
			setLoadingDirectory(false);
		});
		const unsubReviews = subscribePublicReviews((rows) => {
			if (!active) return;
			setReviews(rows);
		}, () => {});
		return () => {
			active = false;
			unsubWorkers();
			unsubReviews();
		};
	}, [authReady]);
	useEffect(() => {
		if (!authReady || !user) {
			setOpenJobs([]);
			return;
		}
		let active = true;
		const unsubOpenJobs = subscribeOpenJobs((rows) => {
			if (!active) return;
			setOpenJobs(rows);
		}, () => {
			if (!active) return;
			setOpenJobs([]);
		});
		return () => {
			active = false;
			unsubOpenJobs();
		};
	}, [authReady, user]);
	const effectiveOpenJobs = useMemo(() => openJobs.length > 0 ? openJobs : workerOpenJobs, [openJobs, workerOpenJobs]);
	const openJobsInCityCount = useMemo(() => {
		const normalizedCity = city.trim().toLowerCase();
		return effectiveOpenJobs.filter((job) => job.status === "open" && job.customerId !== user?.uid && (!normalizedCity || job.city.trim().toLowerCase() === normalizedCity)).length;
	}, [
		effectiveOpenJobs,
		city,
		user?.uid
	]);
	const tradeCoverage = useMemo(() => {
		const normalizedCity = city.trim().toLowerCase();
		return AI_SUPPORTED_TRADES.map((tradeId) => {
			const def = CORE_SERVICES.find((s) => s.id === tradeId);
			const matching = workers.filter((w) => w.isAvailable !== false && (w.primaryTrade === tradeId || Array.isArray(w.trades) && w.trades.includes(tradeId)) && (!normalizedCity || w.city.trim().toLowerCase() === normalizedCity));
			return {
				id: tradeId,
				nameEn: def?.nameEn || tradeId,
				nameUr: def?.nameUr || "",
				typicalRangeLabel: def?.typicalRangeLabel || "Rs. 1,000 – 4,000",
				activeCount: matching.length
			};
		});
	}, [workers, city]);
	const totalCityWorkers = useMemo(() => tradeCoverage.reduce((sum, row) => sum + row.activeCount, 0), [tradeCoverage]);
	const buildMarketplaceQuery = (extra) => {
		const params = new URLSearchParams();
		if (city.trim()) params.set("city", city.trim());
		if (area.trim()) params.set("area", area.trim());
		if (extra) new URLSearchParams(extra).forEach((v, k) => params.set(k, v));
		return params.toString();
	};
	const renderSuggestedJobCards = (picks) => /* @__PURE__ */ jsxDEV("div", {
		className: "grid grid-cols-1 md:grid-cols-2 gap-2.5",
		children: picks.map((pick) => /* @__PURE__ */ jsxDEV("article", {
			"data-testid": `kaam-ai-suggested-job-${pick.job.id}`,
			className: "bg-white border border-teal-200 hover:border-teal-700 rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-colors",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-start justify-between gap-2.5",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "min-w-0 space-y-0.5",
							children: [
								/* @__PURE__ */ jsxDEV("span", {
									className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-teal-800",
									children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 194,
										columnNumber: 19
									}, this), pick.similarPastJobTitle ? `Similar to: ${pick.similarPastJobTitle}` : "Based on Completed Work"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 193,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("h4", {
									className: "text-xs sm:text-sm font-bold text-slate-900 leading-snug",
									children: pick.job.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 199,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] font-medium text-slate-600",
									children: pick.job.tradeLabelEn
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 202,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "text-right shrink-0",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "block text-[10px] font-semibold uppercase tracking-wide text-slate-500",
								children: "Price Offer"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 205,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-xs sm:text-sm font-extrabold font-mono tabular-nums text-teal-800",
								children: formatCurrencyRs(pick.job.offeredPrice)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 208,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 204,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 191,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 text-teal-700 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 216,
									columnNumber: 17
								}, this),
								pick.job.area,
								", ",
								pick.job.city
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 215,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-500 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 220,
								columnNumber: 17
							}, this), pick.job.urgency === "now" ? "Urgent Now" : pick.job.scheduledFor]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 219,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 214,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("p", {
						className: "text-[11px] font-medium text-teal-900 bg-teal-50/75 border border-teal-200/70 rounded-lg px-2.5 py-1.5 leading-snug",
						children: pick.reason
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 225,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 11
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-100",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "text-[11px] text-slate-500 truncate",
					children: pick.job.customerName
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 231,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					"data-testid": `kaam-ai-suggested-view-details-${pick.job.id}`,
					onClick: () => navigate("/app", buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(pick.job.id)}`)),
					className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
					children: [/* @__PURE__ */ jsxDEV("span", { children: "View Details" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 243,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 244,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 232,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 230,
				columnNumber: 11
			}, this)]
		}, pick.job.id, true, {
			fileName: _jsxFileName,
			lineNumber: 185,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 183,
		columnNumber: 5
	}, this);
	const renderWorkerJobCards = (jobs, options) => {
		const suggestedList = Array.isArray(options?.suggestedJobs) ? options.suggestedJobs : [];
		const suggestedIds = new Set(suggestedList.map((s) => s.job.id));
		const remainingJobs = jobs.filter((job) => !suggestedIds.has(job.id));
		return /* @__PURE__ */ jsxDEV("div", {
			className: "w-full max-w-[96%] space-y-3",
			children: [suggestedList.length > 0 && /* @__PURE__ */ jsxDEV("div", {
				"data-testid": "kaam-ai-chat-suggested-for-you",
				className: "rounded-2xl border border-teal-200 bg-teal-50/45 p-3.5 space-y-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-teal-800 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 273,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("h3", {
							className: "text-xs font-bold text-slate-900",
							children: [
								"Suggested for You (",
								suggestedList.length,
								")"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 274,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 272,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-[11px] font-medium text-teal-900",
						children: "Matched to your past completed work"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 278,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 271,
					columnNumber: 13
				}, this), renderSuggestedJobCards(suggestedList)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 267,
				columnNumber: 11
			}, this), remainingJobs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
				"data-testid": "kaam-ai-worker-jobs",
				className: "rounded-2xl border border-amber-200 bg-amber-50/45 p-3.5 space-y-3",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-4 h-4 text-amber-800 shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 293,
							columnNumber: 17
						}, this), /* @__PURE__ */ jsxDEV("h3", {
							className: "text-xs font-bold text-slate-900",
							children: suggestedList.length > 0 ? `More Matching Jobs (${remainingJobs.length})` : `Worker Discovery Results (${remainingJobs.length})`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 294,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 292,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-[11px] font-medium text-amber-900",
						children: "Open in Worker Mode to inspect details & place a bid"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 300,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 291,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-2.5",
					children: remainingJobs.map((job) => /* @__PURE__ */ jsxDEV("article", {
						"data-testid": `kaam-ai-worker-job-${job.id}`,
						className: "bg-white border border-slate-200 hover:border-teal-700/50 rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-colors",
						children: [/* @__PURE__ */ jsxDEV("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-start justify-between gap-2.5",
									children: [/* @__PURE__ */ jsxDEV("div", {
										className: "min-w-0 space-y-0.5",
										children: [/* @__PURE__ */ jsxDEV("h4", {
											className: "text-xs sm:text-sm font-bold text-slate-900 leading-snug",
											children: job.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 315,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("p", {
											className: "text-[11px] font-medium text-slate-600",
											children: [job.tradeLabelEn, job.isDirectToMe ? " · Direct Request" : ""]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 318,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 314,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "block text-[10px] font-semibold uppercase tracking-wide text-slate-500",
											children: "Price Offer"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 324,
											columnNumber: 25
										}, this), /* @__PURE__ */ jsxDEV("span", {
											className: "text-xs sm:text-sm font-extrabold font-mono tabular-nums text-teal-800",
											children: formatCurrencyRs(job.offeredPrice)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 327,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 323,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 313,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600",
									children: [/* @__PURE__ */ jsxDEV("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3 h-3 text-teal-700 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 335,
												columnNumber: 25
											}, this),
											job.area,
											", ",
											job.city
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 334,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-500 shrink-0" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 339,
											columnNumber: 25
										}, this), job.urgency === "now" ? "Urgent Now" : job.scheduledFor]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 338,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 333,
									columnNumber: 21
								}, this),
								Array.isArray(job.skillMatchReasons) && job.skillMatchReasons.length > 0 ? /* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] font-medium text-teal-900 bg-teal-50/70 border border-teal-200/70 rounded-lg px-2.5 py-1.5 leading-snug",
									children: job.skillMatchReasons[0]
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 345,
									columnNumber: 23
								}, this) : job.description && /* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] text-slate-600 line-clamp-2 leading-snug",
									children: job.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 350,
									columnNumber: 25
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 312,
							columnNumber: 19
						}, this), /* @__PURE__ */ jsxDEV("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-100",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] text-slate-500 truncate",
								children: job.customerName
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 358,
								columnNumber: 21
							}, this), /* @__PURE__ */ jsxDEV("button", {
								type: "button",
								"data-testid": `kaam-ai-view-details-${job.id}`,
								onClick: () => navigate("/app", buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(job.id)}`)),
								className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ jsxDEV("span", { children: "View Details" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 370,
									columnNumber: 23
								}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 371,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 359,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 357,
							columnNumber: 19
						}, this)]
					}, job.id, true, {
						fileName: _jsxFileName,
						lineNumber: 307,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 305,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 287,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 265,
			columnNumber: 7
		}, this);
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "min-h-[calc(100vh-10rem)] kaam-page-canvas py-8 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "max-w-7xl mx-auto space-y-6",
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsxDEV("h1", {
						className: "text-2xl sm:text-3xl font-bold tracking-tight text-slate-900",
						children: ["Kaam AI ", /* @__PURE__ */ jsxDEV("span", {
							className: "font-urdu text-teal-700 ml-1",
							children: "کام اے آئی"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 390,
							columnNumber: 23
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 389,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs sm:text-sm text-slate-600",
						children: language === "ur" ? "اردو، رومن اردو یا انگریزی میں کام بک کریں یا کاریگر کی حیثیت سے اپنے شعبے کے دستیاب کام تلاش کریں۔" : "Book household repairs with fair PKR estimates, or tell Kaam AI what work you perform as a worker to see matching open jobs."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 392,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 388,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0",
					children: [/* @__PURE__ */ jsxDEV("label", {
						className: "inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs font-semibold text-slate-700",
						children: [
							/* @__PURE__ */ jsxDEV(MapPin, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 401,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "sr-only",
								children: "City"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 402,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("select", {
								"aria-label": "Select city for Kaam AI",
								value: city,
								onChange: (e) => setCity(e.target.value),
								className: "bg-transparent text-slate-900 font-semibold focus:outline-none cursor-pointer",
								children: CITY_OPTIONS.map((cityName) => /* @__PURE__ */ jsxDEV("option", {
									value: cityName,
									children: cityName
								}, cityName, false, {
									fileName: _jsxFileName,
									lineNumber: 410,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 403,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 400,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => navigate("/app", buildMarketplaceQuery()),
						className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
						children: [/* @__PURE__ */ jsxDEV("span", { children: "Open Marketplace" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 422,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 423,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 417,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 399,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 387,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV(motion.div, {
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 12
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .25,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "lg:col-span-8",
					children: /* @__PURE__ */ jsxDEV(KaamAiAssistant, {
						city,
						area: area || userAccount?.defaultArea || "",
						workers,
						reviews,
						openJobs: effectiveOpenJobs,
						completedJobs: completedWorkerJobs,
						workerProfile,
						submitButtonLabel: "Ask AI",
						isDedicatedPage: true,
						onRequireLogin: () => navigate("/login", "redirect=/ai"),
						onRequireSignup: () => navigate("/signup", "redirect=/ai"),
						onJobCreated: () => {},
						onFocusJob: (jobId) => navigate("/app", buildMarketplaceQuery(`jobId=${encodeURIComponent(jobId)}`)),
						onFocusWorkerJob: (jobId) => navigate("/app", buildMarketplaceQuery(`tab=worker&jobId=${encodeURIComponent(jobId)}`)),
						renderWorkerJobCards: (jobs, options) => renderWorkerJobCards(jobs, options),
						renderSuggestedJobCards: (picks) => renderSuggestedJobCards(picks)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 436,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 435,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("aside", {
					className: "lg:col-span-4 space-y-5",
					children: [
						/* @__PURE__ */ jsxDEV("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ jsxDEV("h2", {
									className: "text-sm font-bold text-slate-900",
									children: ["Live Trades in ", city]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 469,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("span", {
									className: "text-xs font-semibold text-teal-800 font-mono-tabular",
									children: loadingDirectory ? "..." : user && openJobsInCityCount > 0 ? `${totalCityWorkers} active · ${openJobsInCityCount} open jobs` : `${totalCityWorkers} active`
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 472,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 468,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "divide-y divide-slate-100",
								children: tradeCoverage.map((row) => /* @__PURE__ */ jsxDEV("div", {
									className: "py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
										className: "font-semibold text-slate-900",
										children: [
											row.nameEn,
											" ",
											/* @__PURE__ */ jsxDEV("span", {
												className: "font-urdu text-teal-800 font-normal ml-1",
												children: row.nameUr
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 490,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 488,
										columnNumber: 23
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-[11px] text-slate-500 font-mono-tabular mt-0.5",
										children: row.typicalRangeLabel
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 494,
										columnNumber: 23
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 487,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("span", {
										className: "text-xs font-semibold text-slate-700 font-mono-tabular shrink-0",
										children: loadingDirectory ? "—" : `${row.activeCount} worker${row.activeCount === 1 ? "" : "s"}`
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 498,
										columnNumber: 21
									}, this)]
								}, row.id, true, {
									fileName: _jsxFileName,
									lineNumber: 483,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 481,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 467,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-3",
							children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-sm font-bold text-slate-900",
								children: "How Kaam AI Works"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 510,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("ol", {
								className: "space-y-2.5 text-xs text-slate-600 leading-relaxed",
								children: [
									/* @__PURE__ */ jsxDEV("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 513,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", { children: [/* @__PURE__ */ jsxDEV("strong", {
											className: "text-slate-800",
											children: "Book a service:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 515,
											columnNumber: 21
										}, this), " Describe your issue in English, Roman Urdu, or Urdu for a fair PKR range and instant worker dispatch."] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 514,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 512,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 520,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", { children: [/* @__PURE__ */ jsxDEV("strong", {
											className: "text-slate-800",
											children: "Find worker jobs:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 522,
											columnNumber: 21
										}, this), " Tell Kaam AI what work you perform (e.g., “I am looking for plumbing work”) to list matching posted tasks."] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 521,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 519,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 528,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV("span", { children: [/* @__PURE__ */ jsxDEV("strong", {
											className: "text-slate-800",
											children: "Act in one tap:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 530,
											columnNumber: 21
										}, this), " Confirm to post your request or open any matched job directly in Worker Mode to send a bid."] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 529,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 527,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 511,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 509,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5",
							children: [/* @__PURE__ */ jsxDEV("h2", {
								className: "text-sm font-bold text-slate-900",
								children: "Marketplace Shortcuts"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 539,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "grid grid-cols-1 gap-2",
								children: [
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", buildMarketplaceQuery("post=1")),
										className: "w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(Wrench, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 547,
												columnNumber: 21
											}, this), "Post Task Manually"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 546,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 550,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 541,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", buildMarketplaceQuery("tab=inbox")),
										className: "w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 558,
												columnNumber: 21
											}, this), "Inbox & Custom Offers"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 557,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 561,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 552,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", buildMarketplaceQuery("tab=worker")),
										className: "w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(Briefcase, { className: "w-3.5 h-3.5 text-amber-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 569,
												columnNumber: 21
											}, this), "Worker Mode"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 568,
											columnNumber: 19
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 572,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 563,
										columnNumber: 17
									}, this),
									user && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/hired-jobs"),
										className: "w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 581,
												columnNumber: 23
											}, this), "Hired & Active Jobs"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 580,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 584,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 575,
										columnNumber: 19
									}, this),
									user && /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => navigate("/app", buildMarketplaceQuery("tab=profile")),
										className: "w-full inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors",
										children: [/* @__PURE__ */ jsxDEV("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ jsxDEV(User, { className: "w-3.5 h-3.5 text-slate-700" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 594,
												columnNumber: 23
											}, this), "Profile & History"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 593,
											columnNumber: 21
										}, this), /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 597,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 588,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 540,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 538,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 465,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 429,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 385,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 384,
		columnNumber: 5
	}, this);
}
export { KaamAI, KaamAI as default };

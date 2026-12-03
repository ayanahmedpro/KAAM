import { o as __exportAll } from "./firebaseAuth-Bmi2-pvw.js";
import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { r as RotateCcw } from "./VerifiedWorkerBadge-BCKTyN9b.js";
import { i as formatDataUrlSizeKb, n as compressTaskPhotoFile, o as Trash2, r as createSampleRepairPhotoDataUrl } from "./imageUpload-BdpvPuGZ.js";
import { Ct as generateSampleVoiceNoteDataUrl, F as canChatOnAcceptedJob, In as validateReviewInput, It as getQuickReplyChatChips, Pt as getJobServiceDisplayName, Yt as isValidVoiceDataUrl, ft as formatChatTimestamp, ht as formatCurrencyRs, m as REPAIR_PHOTO_TAG_LABELS, p as QUICK_ARRIVAL_PRESETS, t as ARRIVAL_STATUS_LABELS, tt as encodePcmFloat32ToWavDataUrl, zt as getStarFillRatios } from "./kaamLogic-C7VI75V4.js";
import { M as CircleCheck, N as CircleAlert, P as ChevronDown, h as Star, j as Clock, k as ExternalLink, l as useLanguage, u as X, w as MessageSquare, y as Send } from "../entry-server.js";
import { getOrCreateConversation, sendInboxArrivalUpdate, sendInboxPhotoMessage, sendInboxTextMessage, sendInboxVoiceMessage, submitJobReview, subscribeConversationMessages } from "./firestoreService-DPHwMBz9.js";
import { useEffect, useRef, useState } from "react";
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bell = createLucideIcon("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarClock = createLucideIcon("calendar-clock", [
	["path", {
		d: "M16 14v2.2l1.6 1",
		key: "fo4ql5"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["path", {
		d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",
		key: "1osxxc"
	}],
	["path", {
		d: "M3 10h5",
		key: "r794hk"
	}],
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["circle", {
		cx: "16",
		cy: "16",
		r: "6",
		key: "qoo3c4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Heart = createLucideIcon("heart", [["path", {
	d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
	key: "mvr1a0"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ImagePlus = createLucideIcon("image-plus", [
	["path", {
		d: "M16 5h6",
		key: "1vod17"
	}],
	["path", {
		d: "M19 2v6",
		key: "4bpg5p"
	}],
	["path", {
		d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
		key: "1ue2ih"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Maximize2 = createLucideIcon("maximize-2", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "m21 3-7 7",
		key: "1l2asr"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M9 21H3v-6",
		key: "wtvkvv"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mic = createLucideIcon("mic", [
	["path", {
		d: "M12 19v3",
		key: "npa21l"
	}],
	["path", {
		d: "M19 10v2a7 7 0 0 1-14 0v-2",
		key: "1vc78b"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "13",
		rx: "3",
		key: "s6n7sd"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Receipt = createLucideIcon("receipt", [
	["path", {
		d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
		key: "q3az6g"
	}],
	["path", {
		d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",
		key: "1h4pet"
	}],
	["path", {
		d: "M12 17.5v-11",
		key: "1jc1ny"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Volume2 = createLucideIcon("volume-2", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["path", {
		d: "M16 9a5 5 0 0 1 0 6",
		key: "1q6k2b"
	}],
	["path", {
		d: "M19.364 18.364a9 9 0 0 0 0-12.728",
		key: "ijwkga"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wallet = createLucideIcon("wallet", [["path", {
	d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
	key: "18etb6"
}], ["path", {
	d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
	key: "xoc0q4"
}]]);
// src/components/VoiceRecorderControl.tsx
var _jsxFileName$6 = "/app/applet/src/components/VoiceRecorderControl.tsx";
function normalizeAudioDataUrl(rawUrl) {
	if (!rawUrl || !rawUrl.startsWith("data:")) return rawUrl;
	const commaIdx = rawUrl.indexOf(",");
	if (commaIdx === -1) return rawUrl;
	const header = rawUrl.slice(0, commaIdx);
	const body = rawUrl.slice(commaIdx + 1);
	let normalizedHeader = header.replace(/\s+/g, "").replace(/^data:video\/(webm|ogg|mp4)/i, "data:audio/$1").replace(/^data:audio\/x-wav/i, "data:audio/wav").replace(/^data:audio\/wave/i, "data:audio/wav");
	const match = normalizedHeader.match(/^data:audio\/(webm|ogg|mp4|mpeg|wav|aac)(?:;(codecs=[a-zA-Z0-9._-]+))?.*?;base64$/i);
	if (match) normalizedHeader = `data:audio/${match[1].toLowerCase()}${match[2] ? `;${match[2]}` : ""};base64`;
	return `${normalizedHeader},${body}`;
}
async function queryMicPermissionState() {
	try {
		if (typeof navigator === "undefined" || !navigator.permissions?.query) return "unknown";
		const status = await navigator.permissions.query({ name: "microphone" });
		if (status.state === "granted" || status.state === "denied" || status.state === "prompt") return status.state;
		return "unknown";
	} catch {
		return "unknown";
	}
}
async function formatMicErrorMessage(err) {
	const name = err instanceof DOMException || err instanceof Error ? err.name : "";
	const msg = err instanceof Error ? err.message : "";
	const lowerMsg = msg.toLowerCase();
	const isEmbedded = typeof window !== "undefined" && window.self !== window.top;
	const permState = await queryMicPermissionState();
	if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") {
		if (permState === "granted" && (isEmbedded || lowerMsg.includes("policy") || lowerMsg.includes("iframe"))) return "Your browser microphone permission is granted, but this embedded preview frame restricts microphone capture. Open Kaam directly in its own browser tab to record live audio, or attach a Sample Voice Note.";
		if (permState === "granted") return `Microphone permission is granted in the browser, but audio capture was blocked (${msg || name}). Check your OS/device microphone privacy toggle or retry.`;
		if (permState === "denied") return "Microphone permission is blocked in your browser site settings. Click the lock/mic icon beside the URL bar, allow Microphone, and click Retry.";
		if (isEmbedded && lowerMsg.includes("policy")) return "This embedded preview frame blocks microphone capture via Permissions-Policy. Open the app in a standalone tab to record live audio.";
		return "Microphone permission was not granted yet. Allow microphone access when prompted by your browser and tap Retry.";
	}
	if (name === "NotFoundError" || name === "DevicesNotFoundError") return "No microphone was detected on this device. Connect a mic or headset and try again.";
	if (name === "NotReadableError" || name === "TrackStartError") return "Your microphone is currently busy in another app or browser tab. Close other audio apps and retry.";
	return msg ? `Unable to start microphone recording (${msg}). You can retry or attach a Sample Voice Note.` : "Unable to access microphone hardware. Check your audio input device and retry.";
}
async function acquireMicrophoneStream() {
	if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) throw new Error("Microphone capture API is unavailable in this browser.");
	try {
		return await navigator.mediaDevices.getUserMedia({ audio: {
			echoCancellation: true,
			noiseSuppression: true,
			autoGainControl: true
		} });
	} catch (err) {
		const errName = err instanceof DOMException || err instanceof Error ? err.name : "";
		if (errName === "OverconstrainedError" || errName === "ConstraintNotSatisfiedError") return navigator.mediaDevices.getUserMedia({ audio: true });
		throw err;
	}
}
function VoiceRecorderControl({ value, durationSec, onChange, label = `Optional Voice Note (Urdu or English, max 30s)`, compact = false, disabled = false }) {
	const [recording, setRecording] = useState(false);
	const [elapsed, setElapsed] = useState(0);
	const [error, setError] = useState("");
	const recorderRef = useRef(null);
	const chunksRef = useRef([]);
	const timerRef = useRef(null);
	const streamRef = useRef(null);
	const startedAtRef = useRef(0);
	const audioCtxRef = useRef(null);
	const processorRef = useRef(null);
	const sourceNodeRef = useRef(null);
	const pcmChunksRef = useRef([]);
	const usingPcmFallbackRef = useRef(false);
	const supportsCapture = typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
	const cleanupHardware = () => {
		if (timerRef.current) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
		if (processorRef.current) {
			try {
				processorRef.current.disconnect();
			} catch {}
			processorRef.current.onaudioprocess = null;
			processorRef.current = null;
		}
		if (sourceNodeRef.current) {
			try {
				sourceNodeRef.current.disconnect();
			} catch {}
			sourceNodeRef.current = null;
		}
		if (audioCtxRef.current) {
			audioCtxRef.current.close().catch(() => void 0);
			audioCtxRef.current = null;
		}
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
		}
	};
	useEffect(() => {
		return () => {
			if (recorderRef.current && recorderRef.current.state !== "inactive") try {
				recorderRef.current.stop();
			} catch {}
			cleanupHardware();
		};
	}, []);
	const finalizePcmRecording = () => {
		const sampleRate = audioCtxRef.current?.sampleRate || 44100;
		const chunks = pcmChunksRef.current.slice();
		pcmChunksRef.current = [];
		const elapsedExact = Math.max(1, Math.min(30, Math.round((Date.now() - startedAtRef.current) / 1e3)));
		cleanupHardware();
		usingPcmFallbackRef.current = false;
		const encoded = encodePcmFloat32ToWavDataUrl({
			chunks,
			sourceSampleRate: sampleRate,
			targetSampleRate: 8e3,
			maxDurationSec: 30
		});
		if (!encoded.dataUrl || !isValidVoiceDataUrl(encoded.dataUrl)) {
			setError("No audio frames were captured. Speak near the microphone and try again.");
			return;
		}
		onChange(encoded.dataUrl, Math.max(encoded.durationSec, elapsedExact));
	};
	const stopRecording = () => {
		if (timerRef.current) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
		setRecording(false);
		if (usingPcmFallbackRef.current) {
			finalizePcmRecording();
			return;
		}
		if (recorderRef.current && recorderRef.current.state !== "inactive") try {
			recorderRef.current.stop();
		} catch {
			cleanupHardware();
		}
		else cleanupHardware();
	};
	const handleInsertSampleVoiceNote = () => {
		if (disabled) return;
		setError("");
		onChange(generateSampleVoiceNoteDataUrl(1), 1);
	};
	const startPcmFallbackRecorder = (stream) => {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) throw new Error("Audio recording engine unavailable in this browser.");
		const ctx = new AudioCtx();
		if (ctx.state === "suspended") ctx.resume().catch(() => void 0);
		audioCtxRef.current = ctx;
		const source = ctx.createMediaStreamSource(stream);
		sourceNodeRef.current = source;
		const processor = ctx.createScriptProcessor(4096, 1, 1);
		processorRef.current = processor;
		pcmChunksRef.current = [];
		usingPcmFallbackRef.current = true;
		processor.onaudioprocess = (ev) => {
			const channel = ev.inputBuffer.getChannelData(0);
			if (channel && channel.length > 0) pcmChunksRef.current.push(new Float32Array(channel));
		};
		const muteGain = ctx.createGain();
		muteGain.gain.value = 0;
		source.connect(processor);
		processor.connect(muteGain);
		muteGain.connect(ctx.destination);
	};
	const downsampleBlobToWavDataUrl = async (blob) => {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		const ctx = new AudioCtx();
		try {
			const arrayBuf = await blob.arrayBuffer();
			const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
			const channel = decoded.getChannelData(0);
			const encoded = encodePcmFloat32ToWavDataUrl({
				chunks: [new Float32Array(channel)],
				sourceSampleRate: decoded.sampleRate || 44100,
				targetSampleRate: 8e3,
				maxDurationSec: 30
			});
			if (encoded.dataUrl && isValidVoiceDataUrl(encoded.dataUrl)) return encoded;
			return null;
		} catch {
			return null;
		} finally {
			ctx.close().catch(() => void 0);
		}
	};
	const createBestMediaRecorder = (stream) => {
		if (typeof MediaRecorder === "undefined") return null;
		const supportedMime = [
			"audio/webm;codecs=opus",
			"audio/webm",
			"audio/ogg;codecs=opus",
			"audio/mp4"
		].find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
		const attempts = [];
		if (supportedMime) {
			attempts.push(() => new MediaRecorder(stream, {
				mimeType: supportedMime,
				audioBitsPerSecond: 16e3
			}));
			attempts.push(() => new MediaRecorder(stream, { mimeType: supportedMime }));
		}
		attempts.push(() => new MediaRecorder(stream, { audioBitsPerSecond: 16e3 }));
		attempts.push(() => new MediaRecorder(stream));
		for (const make of attempts) try {
			return make();
		} catch {}
		return null;
	};
	const startRecording = async () => {
		if (disabled || recording) return;
		if (!supportsCapture) {
			setError("Microphone capture API is not supported in this browser context. Use Sample Voice Note instead.");
			return;
		}
		setError("");
		let stream;
		try {
			stream = await acquireMicrophoneStream();
		} catch (err) {
			setRecording(false);
			setError(await formatMicErrorMessage(err));
			return;
		}
		streamRef.current = stream;
		startedAtRef.current = Date.now();
		setElapsed(0);
		try {
			const recorder = createBestMediaRecorder(stream);
			if (recorder) {
				usingPcmFallbackRef.current = false;
				chunksRef.current = [];
				recorderRef.current = recorder;
				recorder.ondataavailable = (ev) => {
					if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
				};
				recorder.onerror = () => {
					setRecording(false);
					cleanupHardware();
					setError("Audio stream interrupted while recording. Please retry.");
				};
				recorder.onstop = () => {
					const recordedSec = Math.max(1, Math.min(30, Math.round((Date.now() - startedAtRef.current) / 1e3)));
					const blobType = recorder.mimeType || chunksRef.current[0]?.type || "audio/webm";
					const blob = new Blob(chunksRef.current, { type: blobType });
					cleanupHardware();
					if (blob.size === 0) {
						setError("Recorded clip was empty. Please hold recording for at least 1 second.");
						return;
					}
					const reader = new FileReader();
					reader.onloadend = () => {
						const normalized = normalizeAudioDataUrl(typeof reader.result === "string" ? reader.result : "");
						if (isValidVoiceDataUrl(normalized)) {
							onChange(normalized, recordedSec);
							return;
						}
						downsampleBlobToWavDataUrl(blob).then((compressed) => {
							if (compressed) onChange(compressed.dataUrl, Math.max(recordedSec, compressed.durationSec));
							else setError("Voice clip exceeded the 450 KB Firestore limit or used an unsupported codec. Try a slightly shorter clip.");
						});
					};
					reader.readAsDataURL(blob);
				};
				try {
					recorder.start(250);
				} catch {
					recorderRef.current = null;
					startPcmFallbackRecorder(stream);
				}
			} else startPcmFallbackRecorder(stream);
			setRecording(true);
			timerRef.current = window.setInterval(() => {
				const sec = Math.floor((Date.now() - startedAtRef.current) / 1e3);
				setElapsed(Math.min(30, sec));
				if (sec >= 30) stopRecording();
			}, 250);
		} catch (err) {
			cleanupHardware();
			setRecording(false);
			const detail = err instanceof Error ? err.message : "Recorder initialization failed.";
			setError(`Could not initialize audio recorder (${detail}). Tap Retry or use Sample Voice Note.`);
		}
	};
	const progressPct = Math.min(100, Math.round(elapsed / 30 * 100));
	if (compact) return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					!recording ? /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled,
						onClick: () => void startRecording(),
						"aria-label": "Record voice note",
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-[#FAFAF9] hover:border-teal-700 text-xs font-semibold text-slate-700 disabled:opacity-50 whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(Mic, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 464,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: value ? "Re-record Voice" : `Record Voice (max 30s)` }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 465,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 457,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: stopRecording,
						"aria-label": "Stop voice recording",
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(Square, { className: "w-3.5 h-3.5 fill-current" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 474,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [
							"Stop (",
							elapsed,
							"s / ",
							30,
							"s)"
						] }, void 0, true, {
							fileName: _jsxFileName$6,
							lineNumber: 475,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 468,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled: disabled || recording,
						onClick: handleInsertSampleVoiceNote,
						"data-testid": "sample-voice-note-button",
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-300 bg-teal-50/60 hover:bg-teal-50 text-xs font-semibold text-teal-800 disabled:opacity-50 whitespace-nowrap",
						children: [/* @__PURE__ */ jsxDEV(Volume2, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 487,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Send Sample Voice Note" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 488,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 480,
						columnNumber: 11
					}, this),
					value && /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 flex-1 min-w-[200px]",
						children: [
							/* @__PURE__ */ jsxDEV("audio", {
								controls: true,
								src: value,
								className: "h-8 max-w-full"
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 492,
								columnNumber: 15
							}, this),
							durationSec > 0 && /* @__PURE__ */ jsxDEV("span", {
								className: "text-[11px] font-mono-tabular text-slate-500 whitespace-nowrap",
								children: [durationSec, "s"]
							}, void 0, true, {
								fileName: _jsxFileName$6,
								lineNumber: 494,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => onChange("", 0),
								"aria-label": "Delete recorded voice note",
								className: "p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-700 hover:bg-rose-50",
								children: /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$6,
									lineNumber: 504,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 498,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 491,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 455,
				columnNumber: 9
			}, this),
			recording && /* @__PURE__ */ jsxDEV("div", {
				className: "h-1.5 w-full rounded-full bg-slate-200 overflow-hidden",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "h-full bg-rose-600 transition-all duration-200",
					style: { width: `${progressPct}%` }
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 511,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 510,
				columnNumber: 11
			}, this),
			error && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "text-xs text-rose-700 flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 519,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => void startRecording(),
					className: "inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline",
					children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3 h-3" }, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 525,
						columnNumber: 15
					}, this), "Retry Mic"]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 520,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 518,
				columnNumber: 11
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 454,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("div", {
		className: "rounded-xl border border-slate-200 bg-[#FAFAF9] p-4 space-y-2.5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "text-xs font-semibold text-slate-800",
					children: label
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 537,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [recording ? /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: stopRecording,
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold",
						children: [
							/* @__PURE__ */ jsxDEV(Square, { className: "w-3.5 h-3.5 fill-current" }, void 0, false, {
								fileName: _jsxFileName$6,
								lineNumber: 545,
								columnNumber: 15
							}, this),
							"Stop Recording (",
							elapsed,
							"s / ",
							30,
							"s)"
						]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 540,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled,
						onClick: () => void startRecording(),
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-xs font-semibold disabled:opacity-50",
						children: [/* @__PURE__ */ jsxDEV(Mic, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 555,
							columnNumber: 15
						}, this), value ? "Record Again" : `Record Voice Note (up to 30s)`]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 549,
						columnNumber: 13
					}, this), !recording && /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled,
						onClick: handleInsertSampleVoiceNote,
						"data-testid": "sample-voice-note-button",
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-300 bg-teal-50/60 hover:bg-teal-50 text-teal-800 text-xs font-semibold disabled:opacity-50",
						children: [/* @__PURE__ */ jsxDEV(Volume2, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 567,
							columnNumber: 15
						}, this), "Sample Voice"]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 560,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 538,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 536,
				columnNumber: 7
			}, this),
			recording && /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "h-1.5 w-full rounded-full bg-slate-200 overflow-hidden",
					children: /* @__PURE__ */ jsxDEV("div", {
						className: "h-full bg-rose-600 transition-all duration-200",
						style: { width: `${progressPct}%` }
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 577,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 576,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("p", {
					className: "text-[11px] text-slate-500",
					children: [
						"Recording live audio — up to ",
						30,
						" seconds supported."
					]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 582,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 575,
				columnNumber: 9
			}, this),
			value && /* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center gap-3 pt-1",
				children: [
					/* @__PURE__ */ jsxDEV("audio", {
						controls: true,
						src: value,
						className: "h-9 flex-1 min-w-[200px]"
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 590,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("span", {
						className: "text-xs text-slate-500 font-mono-tabular",
						children: durationSec > 0 ? `${durationSec}s` : "Recorded"
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 591,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => onChange("", 0),
						"aria-label": "Remove voice note",
						className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-rose-700 hover:bg-rose-50",
						children: [/* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 600,
							columnNumber: 13
						}, this), "Remove"]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 594,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 589,
				columnNumber: 9
			}, this),
			error && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs text-rose-800 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
					fileName: _jsxFileName$6,
					lineNumber: 611,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => void startRecording(),
					className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-rose-300 text-rose-900 font-semibold hover:bg-rose-100 shrink-0",
					children: [/* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-3 h-3" }, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 617,
						columnNumber: 13
					}, this), "Retry Mic"]
				}, void 0, true, {
					fileName: _jsxFileName$6,
					lineNumber: 612,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 607,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 535,
		columnNumber: 5
	}, this);
}
// src/components/ChatMediaToolbar.tsx
var _jsxFileName$5 = "/app/applet/src/components/ChatMediaToolbar.tsx";
function ChatMediaToolbar({ role = "customer", disabled = false, sending = false, compact = false, openPhotoDrawerSignal = 0, onSelectQuickPrompt, onSendQuickReply, onSendVoiceNote, onSendPhoto, onSendArrivalUpdate, onError }) {
	const { language } = useLanguage();
	const quickChips = getQuickReplyChatChips(role, language).slice(0, compact ? 3 : 4);
	const fileInputRef = useRef(null);
	const [activeTool, setActiveTool] = useState("none");
	const [compressingPhoto, setCompressingPhoto] = useState(false);
	const [stagedPhotoUrl, setStagedPhotoUrl] = useState("");
	const [photoTag, setPhotoTag] = useState("issue_closeup");
	const [photoCaption, setPhotoCaption] = useState("");
	const [arrivalStatus, setArrivalStatus] = useState("on_the_way");
	const [arrivalTimeLabel, setArrivalTimeLabel] = useState("Arriving in ~30 minutes");
	const [arrivalEtaMinutes, setArrivalEtaMinutes] = useState(30);
	const [arrivalNote, setArrivalNote] = useState("");
	useEffect(() => {
		if (openPhotoDrawerSignal > 0) setActiveTool("photo");
	}, [openPhotoDrawerSignal]);
	const handlePhotoFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		onError("");
		setCompressingPhoto(true);
		try {
			const compressed = await compressTaskPhotoFile(file);
			setStagedPhotoUrl(compressed);
			setActiveTool("photo");
		} catch (err) {
			onError(err instanceof Error ? err.message : "Unable to attach repair photo.");
		} finally {
			setCompressingPhoto(false);
		}
	};
	const handleInsertSamplePhoto = () => {
		onError("");
		try {
			const tagLabel = REPAIR_PHOTO_TAG_LABELS[photoTag] || "Repair Photo";
			const sampleUrl = createSampleRepairPhotoDataUrl(tagLabel);
			setStagedPhotoUrl(sampleUrl);
			if (!photoCaption.trim()) setPhotoCaption(`${tagLabel} attached in chat`);
			setActiveTool("photo");
		} catch (err) {
			onError(err instanceof Error ? err.message : "Unable to create sample photo placeholder.");
		}
	};
	const handlePhotoSubmit = async (e) => {
		e.preventDefault();
		if (!stagedPhotoUrl || disabled || sending) return;
		try {
			await onSendPhoto({
				photoDataUrl: stagedPhotoUrl,
				photoTag,
				caption: photoCaption.trim()
			});
			setStagedPhotoUrl("");
			setPhotoCaption("");
			setActiveTool("none");
		} catch (err) {
			onError(err instanceof Error ? err.message : "Could not send repair photo.");
		}
	};
	const handleArrivalSubmit = async (e) => {
		e.preventDefault();
		if (!arrivalTimeLabel.trim() || disabled || sending) return;
		try {
			await onSendArrivalUpdate({
				status: arrivalStatus,
				timeLabel: arrivalTimeLabel.trim(),
				etaMinutes: arrivalEtaMinutes,
				note: arrivalNote.trim()
			});
			setArrivalNote("");
			setActiveTool("none");
		} catch (err) {
			onError(err instanceof Error ? err.message : "Could not share arrival update.");
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-2.5",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ jsxDEV("input", {
						ref: fileInputRef,
						type: "file",
						accept: "image/jpeg,image/png,image/webp",
						className: "sr-only",
						"aria-label": "Upload repair photo",
						onChange: handlePhotoFileChange
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 147,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled: disabled || compressingPhoto,
						onClick: () => {
							if (activeTool === "photo") setActiveTool("none");
							else setActiveTool("photo");
						},
						className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${activeTool === "photo" ? "bg-teal-700 text-white border-teal-700" : "bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-teal-700 hover:text-teal-800"} disabled:opacity-50`,
						children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 172,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("span", { children: compressingPhoto ? "Preparing Photo..." : "Repair Photo" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 173,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 156,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("button", {
						type: "button",
						disabled,
						"aria-expanded": activeTool === "arrival",
						onClick: () => setActiveTool((prev) => prev === "arrival" ? "none" : "arrival"),
						className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${activeTool === "arrival" ? "bg-amber-600 text-white border-amber-700" : "bg-[#FAFAF9] text-slate-700 border-slate-300 hover:border-amber-600 hover:text-amber-800"} disabled:opacity-50`,
						children: [/* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 187,
							columnNumber: 11
						}, this), /* @__PURE__ */ jsxDEV("span", { children: "Coordinate Arrival" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 188,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 176,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: quickChips.map((chip) => /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							disabled: disabled || sending,
							title: chip.text,
							onClick: () => {
								if (onSendQuickReply) onSendQuickReply(chip.text);
								else onSelectQuickPrompt(chip.text);
							},
							className: "px-2.5 py-1 rounded-lg bg-[#FAFAF9] hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200 hover:border-teal-300 text-[11px] font-semibold transition-colors whitespace-nowrap disabled:opacity-50",
							children: chip.label
						}, chip.id, false, {
							fileName: _jsxFileName$5,
							lineNumber: 193,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 191,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 146,
				columnNumber: 7
			}, this),
			activeTool === "photo" && /* @__PURE__ */ jsxDEV("form", {
				"data-testid": "chat-photo-composer",
				onSubmit: handlePhotoSubmit,
				className: "p-3.5 rounded-xl bg-teal-50/50 border border-teal-200 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-bold text-teal-950",
							children: "Share Repair / Issue Photo"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 221,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setActiveTool("none"),
							"aria-label": "Close repair photo panel",
							className: "p-1 text-slate-500 hover:text-slate-900",
							children: /* @__PURE__ */ jsxDEV(X, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 230,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 224,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 220,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ jsxDEV("label", {
									className: "block text-[11px] font-semibold text-slate-700",
									children: "Photo Type"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 236,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("select", {
									value: photoTag,
									onChange: (e) => setPhotoTag(e.target.value),
									className: "w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700",
									children: Object.entries(REPAIR_PHOTO_TAG_LABELS).map(([key, label]) => /* @__PURE__ */ jsxDEV("option", {
										value: key,
										children: label
									}, key, false, {
										fileName: _jsxFileName$5,
										lineNumber: 243,
										columnNumber: 19
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 237,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 235,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-end",
								children: /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: compressingPhoto,
									onClick: () => fileInputRef.current?.click(),
									className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-teal-300 text-teal-800 hover:bg-teal-50 text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 256,
										columnNumber: 17
									}, this), stagedPhotoUrl ? "Choose Another" : "Upload Photo"]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 250,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 249,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex items-end",
								children: /* @__PURE__ */ jsxDEV("button", {
									type: "button",
									disabled: compressingPhoto,
									onClick: handleInsertSamplePhoto,
									"data-testid": "sample-repair-photo-button",
									className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-teal-400 bg-white text-teal-800 hover:bg-teal-50 text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ jsxDEV(ImagePlus, { className: "w-3.5 h-3.5" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 268,
										columnNumber: 17
									}, this), "Sample Placeholder"]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 261,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 260,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 234,
						columnNumber: 11
					}, this),
					!stagedPhotoUrl ? /* @__PURE__ */ jsxDEV("div", {
						"data-testid": "chat-photo-placeholder-slot",
						className: "p-4 rounded-xl border border-dashed border-teal-300 bg-white/80 text-center space-y-1",
						children: [
							/* @__PURE__ */ jsxDEV(ImagePlus, { className: "w-5 h-5 text-teal-700 mx-auto" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 279,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-xs font-semibold text-slate-800",
								children: "Repair photo attachment placeholder"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 280,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "text-[11px] text-slate-500",
								children: "Upload a JPG, PNG, or WebP photo from your device or insert a sample placeholder to preview and send in this conversation."
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 283,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 275,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("div", {
						className: "flex items-start gap-3 p-2.5 rounded-lg bg-white border border-slate-200",
						children: [
							/* @__PURE__ */ jsxDEV("img", {
								src: stagedPhotoUrl,
								alt: "Repair photo preview",
								loading: "lazy",
								decoding: "async",
								className: "w-20 h-16 object-cover rounded-lg border border-slate-200 shrink-0"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 290,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex-1 min-w-0 space-y-1",
								children: [/* @__PURE__ */ jsxDEV("p", {
									className: "text-[11px] font-semibold text-teal-800",
									children: [
										"Ready to send (",
										formatDataUrlSizeKb(stagedPhotoUrl),
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 298,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("input", {
									type: "text",
									maxLength: 300,
									value: photoCaption,
									onChange: (e) => setPhotoCaption(e.target.value),
									placeholder: "Add note (e.g. Leaking valve behind sink)...",
									className: "w-full px-2.5 py-1.5 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 301,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 297,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("button", {
								type: "button",
								onClick: () => setStagedPhotoUrl(""),
								"aria-label": "Remove staged photo",
								className: "p-1.5 text-slate-400 hover:text-rose-700",
								children: /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 316,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 310,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 289,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex justify-end gap-2",
						children: /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: !stagedPhotoUrl || sending || compressingPhoto,
							className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap",
							children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 327,
								columnNumber: 15
							}, this), sending ? "Sending Photo..." : "Send Repair Photo"]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 322,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 321,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 215,
				columnNumber: 9
			}, this),
			activeTool === "arrival" && /* @__PURE__ */ jsxDEV("form", {
				"data-testid": "chat-arrival-composer",
				onSubmit: handleArrivalSubmit,
				className: "p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-3",
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "text-xs font-bold text-amber-950",
							children: "Coordinate Visit & Arrival Time"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 342,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setActiveTool("none"),
							"aria-label": "Close arrival coordination panel",
							className: "p-1 text-slate-500 hover:text-slate-900",
							children: /* @__PURE__ */ jsxDEV(X, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 351,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 345,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 341,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap gap-1.5",
						children: QUICK_ARRIVAL_PRESETS.map((preset) => /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => {
								setArrivalStatus(preset.status);
								setArrivalTimeLabel(preset.timeLabel);
								setArrivalEtaMinutes(preset.etaMinutes);
							},
							className: "px-2.5 py-1 rounded-lg bg-white border border-amber-300 hover:bg-amber-100 text-[11px] font-semibold text-amber-950",
							children: preset.label
						}, preset.label, false, {
							fileName: _jsxFileName$5,
							lineNumber: 357,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 355,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [/* @__PURE__ */ jsxDEV("select", {
							"aria-label": "Arrival status",
							value: arrivalStatus,
							onChange: (e) => setArrivalStatus(e.target.value),
							className: "px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700",
							children: Object.entries(ARRIVAL_STATUS_LABELS).map(([k, label]) => /* @__PURE__ */ jsxDEV("option", {
								value: k,
								children: label
							}, k, false, {
								fileName: _jsxFileName$5,
								lineNumber: 380,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 373,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("input", {
							type: "text",
							maxLength: 80,
							"aria-label": "Arrival time or window",
							value: arrivalTimeLabel,
							onChange: (e) => setArrivalTimeLabel(e.target.value),
							placeholder: "e.g. Today 4:30 PM",
							className: "sm:col-span-2 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 385,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 372,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-col sm:flex-row gap-2",
						children: [/* @__PURE__ */ jsxDEV("input", {
							type: "text",
							maxLength: 300,
							"aria-label": "Gate or timing instructions",
							value: arrivalNote,
							onChange: (e) => setArrivalNote(e.target.value),
							placeholder: "Optional note (e.g. Call at main gate, parking near Block C)...",
							className: "flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 397,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: sending || arrivalTimeLabel.trim().length < 2,
							className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap",
							children: [/* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 411,
								columnNumber: 15
							}, this), sending ? "Sharing..." : "Share Arrival Update"]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 406,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 396,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 336,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ jsxDEV(VoiceRecorderControl, {
				compact: true,
				disabled: disabled || sending,
				value: "",
				durationSec: 0,
				onChange: (url, sec) => {
					if (url) onSendVoiceNote(url, sec);
				}
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 419,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
// src/components/InboxMessageBubble.tsx
var _jsxFileName$4 = "/app/applet/src/components/InboxMessageBubble.tsx";
function InboxMessageBubble({ message, isMine, compact = false }) {
	const [zoomPhotoOpen, setZoomPhotoOpen] = useState(false);
	const [photoError, setPhotoError] = useState(false);
	useEffect(() => {
		if (!zoomPhotoOpen) return;
		const onKey = (e) => {
			if (e.key === "Escape") setZoomPhotoOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [zoomPhotoOpen]);
	const timeLabel = formatChatTimestamp(message.createdAt);
	if (message.kind === "arrival_update") {
		const status = message.arrivalStatus || "proposing_time";
		const statusText = ARRIVAL_STATUS_LABELS[status] || "Arrival Update";
		const isArrived = status === "arrived";
		const isOnWay = status === "on_the_way";
		return /* @__PURE__ */ jsxDEV("div", {
			className: `flex ${isMine ? "justify-end" : "justify-start"}`,
			children: /* @__PURE__ */ jsxDEV("div", {
				"data-testid": `arrival-card-${message.id}`,
				className: `max-w-[88%] sm:max-w-[78%] rounded-2xl border p-3.5 text-xs space-y-2 shadow-xs ${isArrived ? "bg-teal-50 border-teal-300 text-teal-950" : isOnWay ? "bg-amber-50 border-amber-300 text-amber-950" : "bg-white border-slate-200 text-slate-900"}`,
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-1.5",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide",
							children: [isArrived ? /* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 52,
								columnNumber: 17
							}, this) : /* @__PURE__ */ jsxDEV(CalendarClock, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 54,
								columnNumber: 17
							}, this), statusText]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 50,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-[10px] font-medium text-slate-500",
							children: [isMine ? "You" : message.senderName, timeLabel ? ` · ${timeLabel}` : ""]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 58,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 49,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-bold text-slate-900",
							children: message.arrivalTimeLabel
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 65,
							columnNumber: 13
						}, this), typeof message.arrivalEtaMinutes === "number" && message.arrivalEtaMinutes > 0 && /* @__PURE__ */ jsxDEV("span", {
							className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-mono-tabular font-semibold text-teal-800",
							children: [
								/* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 68,
									columnNumber: 17
								}, this),
								"~",
								message.arrivalEtaMinutes,
								" min"
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 67,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 64,
						columnNumber: 11
					}, this),
					message.text && /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-700 leading-relaxed",
						children: message.text
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 73,
						columnNumber: 28
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 39,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$4,
			lineNumber: 38,
			columnNumber: 7
		}, this);
	}
	if (message.kind === "photo" && message.photoDataUrl) {
		const tagLabel = message.photoTag ? REPAIR_PHOTO_TAG_LABELS[message.photoTag] || "Repair Photo" : "Repair Photo";
		return /* @__PURE__ */ jsxDEV("div", {
			className: `flex ${isMine ? "justify-end" : "justify-start"}`,
			children: /* @__PURE__ */ jsxDEV("div", {
				className: `max-w-[85%] sm:max-w-[75%] rounded-2xl p-3 text-xs space-y-2 ${isMine ? "bg-teal-700 text-white" : "bg-white border border-slate-200 text-slate-900"}`,
				children: [
					/* @__PURE__ */ jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold",
						children: [/* @__PURE__ */ jsxDEV("span", {
							className: isMine ? "text-teal-100" : "text-slate-500",
							children: [isMine ? "You" : message.senderName, timeLabel ? ` · ${timeLabel}` : ""]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 94,
							columnNumber: 13
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${isMine ? "bg-teal-800 text-teal-50 border border-teal-600" : "bg-[#FAFAF9] text-teal-800 border border-slate-200"}`,
							children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3 h-3" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 105,
								columnNumber: 15
							}, this), tagLabel]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 98,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 93,
						columnNumber: 11
					}, this),
					photoError ? /* @__PURE__ */ jsxDEV("div", {
						className: "p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-600 flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-4 h-4 text-teal-700 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 112,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", { children: [tagLabel, " preview unavailable"] }, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 113,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 111,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV("button", {
						type: "button",
						onClick: () => setZoomPhotoOpen(true),
						"aria-label": `Inspect ${tagLabel} from ${isMine ? "you" : message.senderName}`,
						className: "group relative block w-full overflow-hidden rounded-xl border border-black/10 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
						children: [/* @__PURE__ */ jsxDEV("img", {
							src: message.photoDataUrl,
							alt: message.text || tagLabel,
							loading: "lazy",
							decoding: "async",
							onError: () => setPhotoError(true),
							className: `w-full object-cover ${compact ? "max-h-44" : "max-h-60"}`
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 122,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/75 text-white text-[10px] font-semibold opacity-90 group-hover:opacity-100",
							children: [/* @__PURE__ */ jsxDEV(Maximize2, { className: "w-3 h-3" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 131,
								columnNumber: 17
							}, this), "Zoom"]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 130,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 116,
						columnNumber: 13
					}, this),
					message.text && /* @__PURE__ */ jsxDEV("p", {
						className: "leading-relaxed break-words",
						children: message.text
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 137,
						columnNumber: 28
					}, this),
					zoomPhotoOpen && !photoError && /* @__PURE__ */ jsxDEV("div", {
						role: "dialog",
						"aria-modal": "true",
						"aria-label": `${tagLabel} full preview`,
						className: "fixed inset-0 z-50 bg-slate-900/75 p-4 flex items-center justify-center",
						onClick: () => setZoomPhotoOpen(false),
						children: /* @__PURE__ */ jsxDEV("div", {
							className: "relative max-w-2xl w-full bg-white text-slate-900 rounded-2xl p-4 space-y-3 border border-slate-200 shadow-2xl",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ jsxDEV("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("p", {
										className: "text-sm font-bold text-slate-900",
										children: tagLabel
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 153,
										columnNumber: 21
									}, this), /* @__PURE__ */ jsxDEV("p", {
										className: "text-xs text-slate-500",
										children: [
											"Shared by ",
											isMine ? "You" : message.senderName,
											timeLabel ? ` · ${timeLabel}` : ""
										]
									}, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 154,
										columnNumber: 21
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 152,
										columnNumber: 19
									}, this), /* @__PURE__ */ jsxDEV("button", {
										type: "button",
										onClick: () => setZoomPhotoOpen(false),
										"aria-label": "Close repair photo preview",
										className: "p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900",
										children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 165,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 159,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 151,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ jsxDEV("img", {
									src: message.photoDataUrl,
									alt: message.text || tagLabel,
									loading: "lazy",
									decoding: "async",
									className: "w-full max-h-[70vh] object-contain rounded-xl bg-slate-50"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 168,
									columnNumber: 17
								}, this),
								message.text && /* @__PURE__ */ jsxDEV("p", {
									className: "text-xs text-slate-700 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3",
									children: message.text
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 176,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 147,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 140,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 86,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$4,
			lineNumber: 85,
			columnNumber: 7
		}, this);
	}
	return /* @__PURE__ */ jsxDEV("div", {
		className: `flex ${isMine ? "justify-end" : "justify-start"}`,
		children: /* @__PURE__ */ jsxDEV("div", {
			className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1 ${isMine ? "bg-teal-700 text-white" : "bg-white border border-slate-200 text-slate-800"}`,
			children: [/* @__PURE__ */ jsxDEV("div", {
				className: `flex items-center justify-between gap-3 text-[10px] font-semibold ${isMine ? "text-teal-100" : "text-slate-500"}`,
				children: [/* @__PURE__ */ jsxDEV("span", { children: isMine ? "You" : message.senderName }, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 202,
					columnNumber: 11
				}, this), timeLabel && /* @__PURE__ */ jsxDEV("span", { children: timeLabel }, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 203,
					columnNumber: 25
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 197,
				columnNumber: 9
			}, this), message.kind === "voice_note" && message.voiceDataUrl ? /* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1.5 pt-0.5",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "inline-flex items-center gap-1.5 text-[11px] font-semibold",
					children: [
						/* @__PURE__ */ jsxDEV(Mic, { className: "w-3 h-3 shrink-0" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 208,
							columnNumber: 15
						}, this),
						"Voice Note (",
						message.voiceDurationSec || 1,
						"s)"
					]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 207,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV("audio", {
					controls: true,
					src: message.voiceDataUrl,
					className: "h-8 max-w-full"
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 211,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 206,
				columnNumber: 11
			}, this) : /* @__PURE__ */ jsxDEV("p", {
				className: "leading-relaxed break-words",
				children: message.text
			}, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 214,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 190,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 189,
		columnNumber: 5
	}, this);
}
// src/components/JobReviewForm.tsx
var JobReviewForm_exports = /* @__PURE__ */ __exportAll({ JobReviewForm: () => JobReviewForm });
var _jsxFileName$3 = "/app/applet/src/components/JobReviewForm.tsx";
var RATING_LABELS = {
	1: "Poor",
	2: "Fair",
	3: "Good",
	4: "Very Good",
	5: "Excellent"
};
function JobReviewForm({ job, showJobContext = false, onSubmitted }) {
	const [rating, setRating] = useState(5);
	const [hoverRating, setHoverRating] = useState(null);
	const [comment, setComment] = useState("");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const activeStars = hoverRating ?? rating;
	const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
	const commentId = `job-review-comment-${job.id}`;
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		const check = validateReviewInput(rating, comment);
		if (!check.valid) {
			setError(check.error || "Please check your rating and comment.");
			return;
		}
		setSaving(true);
		try {
			await submitJobReview({
				job,
				rating: check.normalizedRating,
				comment: check.sanitizedComment
			});
			setSubmitted(true);
			onSubmitted?.();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not save your review. Please verify your email and try again.");
		} finally {
			setSaving(false);
		}
	};
	if (submitted) return /* @__PURE__ */ jsxDEV("div", {
		role: "status",
		className: "mt-3 p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-2.5 text-xs font-semibold text-teal-900",
		children: [/* @__PURE__ */ jsxDEV(CircleCheck, { className: "w-4 h-4 text-teal-700 shrink-0 mt-0.5" }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 69,
			columnNumber: 9
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "space-y-0.5",
			children: [/* @__PURE__ */ jsxDEV("p", { children: [
				"Thank you! Your ",
				rating,
				"/5 rating has been published to",
				" ",
				job.assignedWorkerName || "the worker",
				"'s profile."
			] }, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 71,
				columnNumber: 11
			}, this), comment.trim() && /* @__PURE__ */ jsxDEV("p", {
				className: "font-normal text-teal-800",
				children: [
					"“",
					comment.trim(),
					"”"
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 76,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 70,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 65,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ jsxDEV("form", {
		"data-testid": `job-review-form-${job.id}`,
		onSubmit: handleSubmit,
		className: "mt-3 p-4 rounded-xl bg-amber-50/45 border border-amber-200 space-y-3",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-start justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ jsxDEV("p", {
						className: "text-xs font-bold text-slate-900",
						children: [
							"Rate ",
							job.assignedWorkerName || "Assigned Worker",
							" for this completed job"
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 91,
						columnNumber: 11
					}, this), showJobContext && /* @__PURE__ */ jsxDEV("p", {
						className: "text-[11px] text-slate-600",
						children: [
							getJobServiceDisplayName(job),
							" · ",
							job.title,
							amount > 0 ? ` · ${formatCurrencyRs(amount)}` : ""
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 95,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 90,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", {
					className: "px-2.5 py-0.5 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800",
					children: [
						activeStars,
						"/5 · ",
						RATING_LABELS[activeStars] || "Rated"
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 101,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 89,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex items-center gap-1.5",
				role: "radiogroup",
				"aria-label": `Select 1 to 5 star rating for ${job.title}`,
				children: [
					1,
					2,
					3,
					4,
					5
				].map((star) => /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					role: "radio",
					"aria-checked": rating === star,
					"aria-label": `Rate ${star} out of 5`,
					onMouseEnter: () => setHoverRating(star),
					onMouseLeave: () => setHoverRating(null),
					onClick: () => setRating(star),
					className: "p-2 rounded-lg hover:bg-amber-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 transition-colors",
					children: /* @__PURE__ */ jsxDEV(Star, { className: `w-5 h-5 transition-colors ${star <= activeStars ? "fill-amber-500 text-amber-500" : "text-slate-300"}` }, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 123,
						columnNumber: 13
					}, this)
				}, star, false, {
					fileName: _jsxFileName$3,
					lineNumber: 112,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 106,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("label", {
						htmlFor: commentId,
						className: "text-xs font-semibold text-slate-700",
						children: "Brief review comment (optional)"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 134,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-[11px] font-mono-tabular text-slate-500",
						children: [comment.length, "/300"]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 137,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 133,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("textarea", {
					id: commentId,
					rows: 2,
					maxLength: 300,
					value: comment,
					onChange: (e) => setComment(e.target.value),
					placeholder: "Share punctuality, work quality, or helpful feedback...",
					className: "w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 resize-none"
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 139,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 132,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxDEV("span", {
					className: "text-[11px] text-slate-500",
					children: "Published publicly on the worker's Kaam profile."
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 151,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("button", {
					type: "submit",
					disabled: saving,
					className: "px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl whitespace-nowrap shrink-0 disabled:opacity-60 transition-colors",
					children: saving ? "Submitting..." : "Submit Rating & Review"
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 154,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 150,
				columnNumber: 7
			}, this),
			error && /* @__PURE__ */ jsxDEV("div", {
				role: "alert",
				className: "p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2",
				children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 168,
					columnNumber: 11
				}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 169,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 164,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 84,
		columnNumber: 5
	}, this);
}
// src/components/StarRating.tsx
var _jsxFileName$2 = "/app/applet/src/components/StarRating.tsx";
var STAR_SIZE_CLASSES = {
	xs: "w-3 h-3",
	sm: "w-3.5 h-3.5",
	md: "w-4 h-4",
	lg: "w-5 h-5"
};
var SCORE_TEXT_CLASSES = {
	xs: "text-[11px]",
	sm: "text-xs",
	md: "text-sm",
	lg: "text-base"
};
function StarRating({ rating, reviewCount = 0, size = "sm", showScore = true, showCount = true, emptyLabel = "No reviews yet", className = "", onClick }) {
	const numericRating = typeof rating === "number" && Number.isFinite(rating) && rating > 0 ? Math.max(0, Math.min(5, rating)) : null;
	const ratios = getStarFillRatios(numericRating ?? 0);
	const iconCls = STAR_SIZE_CLASSES[size];
	const textCls = SCORE_TEXT_CLASSES[size];
	const unitLabel = reviewCount === 1 ? "review" : "reviews";
	const ariaLabel = numericRating !== null ? `Rated ${numericRating.toFixed(1)} out of 5 stars${reviewCount > 0 ? ` based on ${reviewCount} ${unitLabel}` : ""}` : emptyLabel;
	const content = /* @__PURE__ */ jsxDEV("span", {
		className: `inline-flex items-center gap-1.5 ${className}`,
		"aria-label": onClick ? void 0 : ariaLabel,
		children: [/* @__PURE__ */ jsxDEV("span", {
			className: "inline-flex items-center gap-0.5 shrink-0",
			"aria-hidden": "true",
			children: ratios.map((ratio, idx) => /* @__PURE__ */ jsxDEV("span", {
				className: `relative inline-block ${iconCls}`,
				children: [/* @__PURE__ */ jsxDEV(Star, { className: `${iconCls} text-slate-300` }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 63,
					columnNumber: 13
				}, this), ratio > 0 && /* @__PURE__ */ jsxDEV("span", {
					className: "absolute inset-y-0 left-0 overflow-hidden",
					style: { width: `${Math.round(ratio * 100)}%` },
					children: /* @__PURE__ */ jsxDEV(Star, { className: `${iconCls} fill-amber-400 text-amber-500` }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 69,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 65,
					columnNumber: 15
				}, this)]
			}, idx, true, {
				fileName: _jsxFileName$2,
				lineNumber: 62,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 60,
			columnNumber: 7
		}, this), showScore && /* @__PURE__ */ jsxDEV("span", {
			className: `${textCls} inline-flex items-center gap-1 leading-none`,
			children: numericRating !== null ? /* @__PURE__ */ jsxDEV(Fragment, { children: [/* @__PURE__ */ jsxDEV("span", {
				className: "font-mono-tabular font-bold text-slate-900",
				children: numericRating.toFixed(1)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 80,
				columnNumber: 15
			}, this), showCount && reviewCount > 0 && /* @__PURE__ */ jsxDEV("span", {
				className: "text-slate-500 font-medium",
				children: [
					"(",
					reviewCount,
					" ",
					unitLabel,
					")"
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 84,
				columnNumber: 17
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 79,
				columnNumber: 13
			}, this) : /* @__PURE__ */ jsxDEV("span", {
				className: "text-slate-500 font-medium",
				children: emptyLabel
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 90,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 77,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 56,
		columnNumber: 5
	}, this);
	if (onClick) return /* @__PURE__ */ jsxDEV("button", {
		type: "button",
		onClick,
		"aria-label": ariaLabel,
		className: "inline-flex items-center rounded-md hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 text-left",
		children: content
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 99,
		columnNumber: 7
	}, this);
	return content;
}
// src/components/PhotoGalleryStrip.tsx
var _jsxFileName$1 = "/app/applet/src/components/PhotoGalleryStrip.tsx";
function PhotoGalleryStrip({ photos, label, emptyText }) {
	const [zoomSrc, setZoomSrc] = useState(null);
	useEffect(() => {
		if (!zoomSrc) return;
		const onKey = (e) => {
			if (e.key === "Escape") setZoomSrc(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [zoomSrc]);
	if (!photos || photos.length === 0) return emptyText ? /* @__PURE__ */ jsxDEV("p", {
		className: "text-xs text-slate-500",
		children: emptyText
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 23,
		columnNumber: 24
	}, this) : null;
	return /* @__PURE__ */ jsxDEV("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ jsxDEV("p", {
				className: "text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5 text-teal-700" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 29,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("span", { children: label }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 30,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 28,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "flex flex-wrap gap-2",
				children: photos.map((src, index) => /* @__PURE__ */ jsxDEV("button", {
					type: "button",
					onClick: () => setZoomSrc(src),
					"aria-label": `Enlarge ${label} ${index + 1}`,
					className: "w-24 h-20 rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
					children: /* @__PURE__ */ jsxDEV("img", {
						src,
						alt: `${label} ${index + 1}`,
						loading: "lazy",
						decoding: "async",
						className: "w-full h-full object-cover"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 41,
						columnNumber: 13
					}, this)
				}, `${label}-${index}`, false, {
					fileName: _jsxFileName$1,
					lineNumber: 34,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 32,
				columnNumber: 7
			}, this),
			zoomSrc && /* @__PURE__ */ jsxDEV("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${label} full view`,
				className: "fixed inset-0 z-50 bg-slate-900/75 p-4 flex items-center justify-center",
				onClick: () => setZoomSrc(null),
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "relative max-w-2xl w-full bg-white rounded-2xl p-4 space-y-3 border border-slate-200 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxDEV("p", {
							className: "text-sm font-bold text-slate-900",
							children: label
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 65,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "button",
							onClick: () => setZoomSrc(null),
							"aria-label": "Close photo preview",
							className: "p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900",
							children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 72,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 66,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 64,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("img", {
						src: zoomSrc,
						alt: `${label} preview`,
						loading: "lazy",
						decoding: "async",
						className: "w-full max-h-[70vh] object-contain rounded-xl bg-slate-50"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 75,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 60,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 53,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
// src/components/AcceptedJobChatPanel.tsx
var _jsxFileName = "/app/applet/src/components/AcceptedJobChatPanel.tsx";
function AcceptedJobChatPanel({ job, currentUserId, currentUserName, emailVerified, defaultOpen = false, onOpenFullInbox }) {
	const [expanded, setExpanded] = useState(defaultOpen);
	const [conversation, setConversation] = useState(null);
	const [messages, setMessages] = useState([]);
	const [draft, setDraft] = useState("");
	const [loading, setLoading] = useState(false);
	const [sending, setSending] = useState(false);
	const [error, setError] = useState("");
	const scrollContainerRef = useRef(null);
	const isEligible = canChatOnAcceptedJob(job, currentUserId);
	const isCustomer = currentUserId === job.customerId;
	const partnerName = isCustomer ? job.assignedWorkerName || "Assigned Worker" : job.customerName || "Customer";
	const partnerRoleLabel = isCustomer ? "Skilled Worker" : "Customer";
	useEffect(() => {
		if (!expanded || !isEligible || !job.assignedWorkerId) return;
		let cancelled = false;
		let unsubMessages = null;
		const connectChat = async () => {
			setLoading(true);
			setError("");
			try {
				const conv = await getOrCreateConversation({
					clientId: job.customerId,
					clientName: job.customerName || "Customer",
					worker: {
						uid: job.assignedWorkerId,
						displayName: job.assignedWorkerName || "Skilled Worker",
						workerTitle: ""
					}
				});
				if (cancelled) return;
				setConversation(conv);
				unsubMessages = subscribeConversationMessages(conv, currentUserId, (list) => {
					if (!cancelled) {
						setMessages(list);
						setLoading(false);
					}
				}, (err) => {
					if (!cancelled) {
						setError(err.message || "Unable to sync real-time messages.");
						setLoading(false);
					}
				});
			} catch (err) {
				if (!cancelled) {
					setError(err instanceof Error ? err.message : "Verify your email to open real-time chat with your partner.");
					setLoading(false);
				}
			}
		};
		connectChat();
		return () => {
			cancelled = true;
			if (unsubMessages) unsubMessages();
		};
	}, [
		expanded,
		isEligible,
		job.customerId,
		job.customerName,
		job.assignedWorkerId,
		job.assignedWorkerName,
		currentUserId
	]);
	useEffect(() => {
		if (!expanded || !scrollContainerRef.current) return;
		scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
	}, [expanded, messages.length]);
	if (!isEligible) return null;
	const handleSendVoiceNote = async (dataUrl, durationSec) => {
		if (!dataUrl || !conversation) return;
		if (!emailVerified) {
			setError("Please verify your email address before sending voice notes.");
			return;
		}
		setError("");
		setSending(true);
		try {
			await sendInboxVoiceMessage({
				conversation,
				senderId: currentUserId,
				senderName: currentUserName || "Kaam Member",
				voiceDataUrl: dataUrl,
				voiceDurationSec: durationSec
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Voice note could not be sent.");
		} finally {
			setSending(false);
		}
	};
	const handleSendPhoto = async (params) => {
		if (!conversation) return;
		if (!emailVerified) {
			setError("Please verify your email address before sending repair photos.");
			return;
		}
		setError("");
		setSending(true);
		try {
			await sendInboxPhotoMessage({
				conversation,
				senderId: currentUserId,
				senderName: currentUserName || "Kaam Member",
				photoDataUrl: params.photoDataUrl,
				photoTag: params.photoTag,
				caption: params.caption
			});
		} finally {
			setSending(false);
		}
	};
	const handleSendArrivalUpdate = async (params) => {
		if (!conversation) return;
		if (!emailVerified) {
			setError("Please verify your email address before sharing arrival updates.");
			return;
		}
		setError("");
		setSending(true);
		try {
			await sendInboxArrivalUpdate({
				conversation,
				senderId: currentUserId,
				senderName: currentUserName || "Kaam Member",
				status: params.status,
				timeLabel: params.timeLabel,
				etaMinutes: params.etaMinutes,
				note: params.note
			});
		} finally {
			setSending(false);
		}
	};
	const handleSendQuickReply = async (text) => {
		const clean = text.trim();
		if (!clean || !conversation) return;
		if (!emailVerified) {
			setError("Please verify your email address before sending chat messages.");
			return;
		}
		setError("");
		setSending(true);
		try {
			await sendInboxTextMessage({
				conversation,
				senderId: currentUserId,
				senderName: currentUserName || "Kaam Member",
				text: clean
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Quick reply could not be sent.");
		} finally {
			setSending(false);
		}
	};
	const handleSend = async (e) => {
		e.preventDefault();
		const clean = draft.trim();
		if (!clean || !conversation) return;
		if (!emailVerified) {
			setError("Please verify your email address before sending chat messages.");
			return;
		}
		setError("");
		setSending(true);
		try {
			setDraft("");
			await sendInboxTextMessage({
				conversation,
				senderId: currentUserId,
				senderName: currentUserName || "Kaam Member",
				text: clean
			});
		} catch (err) {
			setDraft(clean);
			setError(err instanceof Error ? err.message : "Message could not be sent.");
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ jsxDEV("div", {
		className: "mt-3 pt-3 border-t border-slate-200 space-y-2.5",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ jsxDEV("button", {
				type: "button",
				"aria-expanded": expanded,
				onClick: () => setExpanded((prev) => !prev),
				className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${expanded ? "bg-teal-700 text-white border-teal-700" : "bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100"}`,
				children: [
					/* @__PURE__ */ jsxDEV(MessageSquare, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 267,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ jsxDEV("span", { children: [
						"Live Chat with ",
						partnerName,
						messages.length > 0 ? ` (${messages.length})` : ""
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 268,
						columnNumber: 11
					}, this),
					expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 273,
						columnNumber: 13
					}, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5 shrink-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 275,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 257,
				columnNumber: 9
			}, this), onOpenFullInbox && /* @__PURE__ */ jsxDEV("button", {
				type: "button",
				onClick: () => onOpenFullInbox(job),
				className: "inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0",
				children: [/* @__PURE__ */ jsxDEV("span", { children: "Open in Full Inbox" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 285,
					columnNumber: 13
				}, this), /* @__PURE__ */ jsxDEV(ExternalLink, { className: "w-3 h-3" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 286,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 280,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 256,
			columnNumber: 7
		}, this), expanded && /* @__PURE__ */ jsxDEV("div", {
			className: "rounded-xl border border-slate-200 bg-[#FAFAF9] overflow-hidden",
			children: [
				/* @__PURE__ */ jsxDEV("div", {
					className: "px-3.5 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "flex items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "font-bold text-slate-900",
								children: partnerName
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 295,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "text-slate-500",
								children: ["· ", partnerRoleLabel]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 296,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-[10px] font-semibold text-teal-800",
								children: [/* @__PURE__ */ jsxDEV(CircleCheck, {
									className: "w-3 h-3 text-teal-700 shrink-0",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 298,
									columnNumber: 17
								}, this), "Live Sync"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 297,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 294,
						columnNumber: 13
					}, this), /* @__PURE__ */ jsxDEV("span", {
						className: "text-[11px] font-semibold text-teal-800",
						children: formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 302,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 293,
					columnNumber: 11
				}, this),
				error && /* @__PURE__ */ jsxDEV("div", {
					role: "alert",
					className: "mx-3 mt-2.5 p-2 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-800 flex items-start gap-1.5",
					children: [/* @__PURE__ */ jsxDEV(CircleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 312,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("span", { children: error }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 313,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 308,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					ref: scrollContainerRef,
					className: "p-3.5 space-y-2.5 max-h-72 overflow-y-auto",
					children: loading ? /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500 py-4 text-center",
						children: "Connecting to real-time Firestore chat..."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 322,
						columnNumber: 15
					}, this) : messages.length === 0 ? /* @__PURE__ */ jsxDEV("p", {
						className: "text-xs text-slate-500 py-4 text-center",
						children: "Chat is active! Discuss repair details, share photos, or coordinate your arrival time."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 326,
						columnNumber: 15
					}, this) : messages.map((msg) => /* @__PURE__ */ jsxDEV(InboxMessageBubble, {
						message: msg,
						isMine: msg.senderId === currentUserId,
						compact: true
					}, msg.id, false, {
						fileName: _jsxFileName,
						lineNumber: 331,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 317,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "p-3 bg-white border-t border-slate-200 space-y-2.5",
					children: [/* @__PURE__ */ jsxDEV("form", {
						onSubmit: handleSend,
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsxDEV("input", {
							type: "text",
							maxLength: 800,
							"aria-label": `Message ${partnerName}`,
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							placeholder: `Message ${partnerName} about timing, tools, or repair details...`,
							className: "flex-1 px-3 py-2 text-xs bg-[#FAFAF9] border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 343,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("button", {
							type: "submit",
							disabled: sending || !draft.trim() || !conversation,
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 357,
								columnNumber: 17
							}, this), /* @__PURE__ */ jsxDEV("span", { children: sending ? "Sending" : "Send" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 358,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 352,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 342,
						columnNumber: 13
					}, this), conversation && /* @__PURE__ */ jsxDEV(ChatMediaToolbar, {
						role: isCustomer ? "customer" : "worker",
						compact: true,
						disabled: !emailVerified || !conversation,
						sending,
						onSelectQuickPrompt: (txt) => setDraft(txt),
						onSendQuickReply: handleSendQuickReply,
						onSendVoiceNote: handleSendVoiceNote,
						onSendPhoto: handleSendPhoto,
						onSendArrivalUpdate: handleSendArrivalUpdate,
						onError: setError
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 362,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 341,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 292,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 255,
		columnNumber: 5
	}, this);
}
export { Bell as _, JobReviewForm_exports as a, VoiceRecorderControl as c, Mic as d, Heart as f, CalendarClock as g, Camera as h, JobReviewForm as i, Wallet as l, Check as m, PhotoGalleryStrip as n, InboxMessageBubble as o, ChevronUp as p, StarRating as r, ChatMediaToolbar as s, AcceptedJobChatPanel as t, Receipt as u };

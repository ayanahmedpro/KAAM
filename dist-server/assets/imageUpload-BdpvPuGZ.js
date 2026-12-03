import { t as createLucideIcon } from "./createLucideIcon-EzTpDrp8.js";
import { Jt as isValidTaskPhotoDataUrl, Kt as isValidCnicImageDataUrl } from "./kaamLogic-C7VI75V4.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Gift = createLucideIcon("gift", [
	["rect", {
		x: "3",
		y: "8",
		width: "18",
		height: "4",
		rx: "1",
		key: "bkv52"
	}],
	["path", {
		d: "M12 8v13",
		key: "1c76mn"
	}],
	["path", {
		d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",
		key: "6wjy6b"
	}],
	["path", {
		d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
		key: "1ihvrl"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
// src/utils/imageUpload.ts
var MAX_CNIC_DATA_URL_LENGTH = 32e4;
var MAX_TASK_PHOTO_DATA_URL_LENGTH = 115e3;
var ACCEPTED_IMAGE_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp"
]);
function readFileAsImage(file) {
	return new Promise((resolve, reject) => {
		const objectUrl = URL.createObjectURL(file);
		const img = new Image();
		img.onload = () => {
			URL.revokeObjectURL(objectUrl);
			resolve(img);
		};
		img.onerror = () => {
			URL.revokeObjectURL(objectUrl);
			reject(/* @__PURE__ */ new Error("Could not decode image file. Please select a valid JPG, PNG, or WebP photo."));
		};
		img.src = objectUrl;
	});
}
async function compressCnicImageFile(file) {
	if (!file || !ACCEPTED_IMAGE_TYPES.has(file.type.toLowerCase())) throw new Error("Please upload a JPG, PNG, or WebP image for your CNIC.");
	if (file.size > 15728640) throw new Error("Selected image is too large (max 15 MB). Please choose a smaller photo.");
	const img = await readFileAsImage(file);
	for (const { maxDim, quality } of [
		{
			maxDim: 720,
			quality: .72
		},
		{
			maxDim: 600,
			quality: .6
		},
		{
			maxDim: 480,
			quality: .5
		}
	]) {
		const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
		const targetWidth = Math.max(120, Math.round((img.width || maxDim) * scale));
		const targetHeight = Math.max(80, Math.round((img.height || maxDim) * scale));
		const canvas = document.createElement("canvas");
		canvas.width = targetWidth;
		canvas.height = targetHeight;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Image processing is not supported in this browser.");
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(0, 0, targetWidth, targetHeight);
		ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
		const dataUrl = canvas.toDataURL("image/jpeg", quality);
		if (dataUrl.length <= MAX_CNIC_DATA_URL_LENGTH && isValidCnicImageDataUrl(dataUrl)) return dataUrl;
	}
	throw new Error("Could not compress CNIC image under size limit. Please choose a clearer, cropped photo.");
}
async function compressTaskPhotoFile(file) {
	if (!file || !ACCEPTED_IMAGE_TYPES.has(file.type.toLowerCase())) throw new Error("Please upload a JPG, PNG, or WebP photo.");
	if (file.size > 15728640) throw new Error("Selected photo is too large (max 15 MB). Please choose a smaller photo.");
	const img = await readFileAsImage(file);
	for (const { maxDim, quality } of [
		{
			maxDim: 800,
			quality: .72
		},
		{
			maxDim: 680,
			quality: .62
		},
		{
			maxDim: 600,
			quality: .55
		}
	]) {
		const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
		const targetWidth = Math.max(120, Math.round((img.width || maxDim) * scale));
		const targetHeight = Math.max(80, Math.round((img.height || maxDim) * scale));
		const canvas = document.createElement("canvas");
		canvas.width = targetWidth;
		canvas.height = targetHeight;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Image processing is not supported in this browser.");
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(0, 0, targetWidth, targetHeight);
		ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
		const dataUrl = canvas.toDataURL("image/jpeg", quality);
		if (dataUrl.length <= MAX_TASK_PHOTO_DATA_URL_LENGTH && isValidTaskPhotoDataUrl(dataUrl)) return dataUrl;
	}
	throw new Error("Could not compress task photo under 115 KB. Please pick a simpler or smaller image.");
}
function formatDataUrlSizeKb(dataUrl) {
	if (!dataUrl) return "0 KB";
	if (/^https:\/\//i.test(dataUrl)) return "Cloud Storage";
	const base64Part = dataUrl.split(",")[1] || "";
	const approxBytes = Math.round(base64Part.length * 3 / 4);
	return `${Math.max(1, Math.round(approxBytes / 1024))} KB`;
}
function createSampleRepairPhotoDataUrl(label = "Repair Inspection Photo") {
	const canvas = document.createElement("canvas");
	canvas.width = 480;
	canvas.height = 320;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Canvas preview is unavailable in this browser.");
	ctx.fillStyle = "#F0FDFA";
	ctx.fillRect(0, 0, 480, 320);
	ctx.strokeStyle = "#0F766E";
	ctx.lineWidth = 4;
	ctx.strokeRect(14, 14, 452, 292);
	ctx.fillStyle = "#0F766E";
	ctx.fillRect(36, 40, 408, 44);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = "bold 18px sans-serif";
	ctx.fillText("KAAM REPAIR PHOTO PLACEHOLDER", 52, 68);
	ctx.fillStyle = "#CCFBF1";
	ctx.fillRect(36, 102, 408, 140);
	ctx.fillStyle = "#115E59";
	ctx.fillRect(76, 156, 200, 26);
	ctx.fillRect(250, 128, 32, 82);
	ctx.fillStyle = "#D97706";
	ctx.beginPath();
	ctx.arc(348, 169, 30, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#0F172A";
	ctx.font = "bold 15px sans-serif";
	ctx.fillText(label.slice(0, 40), 36, 272);
	ctx.fillStyle = "#475569";
	ctx.font = "13px sans-serif";
	ctx.fillText("Attached directly in Kaam Inbox chat stream", 36, 294);
	const dataUrl = canvas.toDataURL("image/jpeg", .8);
	if (!isValidTaskPhotoDataUrl(dataUrl)) throw new Error("Could not generate valid sample repair photo.");
	return dataUrl;
}
export { Upload as a, formatDataUrlSizeKb as i, compressTaskPhotoFile as n, Trash2 as o, createSampleRepairPhotoDataUrl as r, Gift as s, compressCnicImageFile as t };

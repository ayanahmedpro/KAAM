import { jsxDEV } from "react/jsx-dev-runtime";
import { motion, useReducedMotion } from "motion/react";
// src/components/JobCompletionSuccessAnimation.tsx
var _jsxFileName = "/app/applet/src/components/JobCompletionSuccessAnimation.tsx";
var CONTAINER_SIZES = {
	sm: "w-11 h-11",
	md: "w-16 h-16",
	lg: "w-24 h-24"
};
var SPARK_ANGLES = [
	0,
	45,
	90,
	135,
	180,
	225,
	270,
	315
];
function JobCompletionSuccessAnimation({ size = "lg", className = "" }) {
	const prefersReducedMotion = useReducedMotion();
	const sizeCls = CONTAINER_SIZES[size];
	return /* @__PURE__ */ jsxDEV("div", {
		"data-testid": "job-completion-lottie-animation",
		"aria-hidden": "true",
		className: `relative inline-flex items-center justify-center shrink-0 select-none ${sizeCls} ${className}`,
		children: /* @__PURE__ */ jsxDEV(motion.svg, {
			viewBox: "0 0 120 120",
			fill: "none",
			className: "w-full h-full overflow-visible",
			initial: prefersReducedMotion ? false : "hidden",
			animate: "visible",
			children: [
				/* @__PURE__ */ jsxDEV(motion.circle, {
					cx: "60",
					cy: "60",
					r: "46",
					stroke: "#0F766E",
					strokeWidth: "2.5",
					variants: {
						hidden: {
							scale: .55,
							opacity: 0
						},
						visible: {
							scale: [
								.6,
								1.18,
								1.28
							],
							opacity: [
								0,
								.45,
								0
							],
							transition: {
								duration: .95,
								ease: [
									.16,
									1,
									.3,
									1
								]
							}
						}
					},
					style: { transformOrigin: "60px 60px" }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV(motion.circle, {
					cx: "60",
					cy: "60",
					r: "39",
					stroke: "#D97706",
					strokeWidth: "1.5",
					strokeDasharray: "6 6",
					variants: {
						hidden: {
							scale: .7,
							opacity: 0,
							rotate: -30
						},
						visible: {
							scale: [
								.7,
								1.05,
								1
							],
							opacity: [
								0,
								.65,
								.35
							],
							rotate: 0,
							transition: {
								duration: .85,
								delay: .1,
								ease: [
									.16,
									1,
									.3,
									1
								]
							}
						}
					},
					style: { transformOrigin: "60px 60px" }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 58,
					columnNumber: 9
				}, this),
				SPARK_ANGLES.map((angle, idx) => {
					const rad = angle * Math.PI / 180;
					const x1 = 60 + Math.cos(rad) * 40;
					const y1 = 60 + Math.sin(rad) * 40;
					const x2 = 60 + Math.cos(rad) * 53;
					const y2 = 60 + Math.sin(rad) * 53;
					const dotX = 60 + Math.cos(rad + .22) * 48;
					const dotY = 60 + Math.sin(rad + .22) * 48;
					const isAmber = idx % 2 === 1;
					return /* @__PURE__ */ jsxDEV("g", { children: [/* @__PURE__ */ jsxDEV(motion.line, {
						x1,
						y1,
						x2,
						y2,
						stroke: isAmber ? "#D97706" : "#059669",
						strokeWidth: "2.5",
						strokeLinecap: "round",
						variants: {
							hidden: {
								pathLength: 0,
								opacity: 0
							},
							visible: {
								pathLength: [
									0,
									1,
									0
								],
								opacity: [
									0,
									1,
									0
								],
								transition: {
									duration: .75,
									delay: .18 + idx * .025,
									ease: [
										.16,
										1,
										.3,
										1
									]
								}
							}
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 94,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV(motion.circle, {
						cx: dotX,
						cy: dotY,
						r: isAmber ? 2.4 : 2,
						fill: isAmber ? "#F59E0B" : "#0F766E",
						variants: {
							hidden: {
								scale: 0,
								opacity: 0
							},
							visible: {
								scale: [
									0,
									1.25,
									0
								],
								opacity: [
									0,
									.9,
									0
								],
								transition: {
									duration: .8,
									delay: .24 + idx * .03,
									ease: "easeOut"
								}
							}
						},
						style: { transformOrigin: `${dotX}px ${dotY}px` }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 115,
						columnNumber: 15
					}, this)] }, angle, true, {
						fileName: _jsxFileName,
						lineNumber: 93,
						columnNumber: 13
					}, this);
				}),
				/* @__PURE__ */ jsxDEV(motion.circle, {
					cx: "60",
					cy: "60",
					r: "30",
					fill: "#0F766E",
					variants: {
						hidden: {
							scale: .3,
							opacity: 0
						},
						visible: {
							scale: 1,
							opacity: 1,
							transition: {
								type: "spring",
								stiffness: 340,
								damping: 18,
								delay: .06
							}
						}
					},
					style: { transformOrigin: "60px 60px" }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 139,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV(motion.circle, {
					cx: "60",
					cy: "60",
					r: "33.5",
					stroke: "#10B981",
					strokeWidth: "2.5",
					strokeLinecap: "round",
					variants: {
						hidden: {
							pathLength: 0,
							opacity: 0
						},
						visible: {
							pathLength: 1,
							opacity: 1,
							transition: {
								duration: .5,
								delay: .12,
								ease: [
									.16,
									1,
									.3,
									1
								]
							}
						}
					},
					style: {
						transformOrigin: "60px 60px",
						rotate: -90
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 161,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV(motion.path, {
					d: "M46 60.5L55.5 70L75 50.5",
					stroke: "#FFFFFF",
					strokeWidth: "5",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					variants: {
						hidden: {
							pathLength: 0,
							opacity: 0
						},
						visible: {
							pathLength: 1,
							opacity: 1,
							transition: {
								pathLength: {
									duration: .42,
									delay: .26,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								opacity: {
									duration: .15,
									delay: .26
								}
							}
						}
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 184,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
export { JobCompletionSuccessAnimation };

"use client";

import { useEffect, useRef, useState } from "react";
import StagePanel from "./StagePanel";

type SuccessStageProps = {
  uid: string;
  packageAmount?: string;
  onReset: () => void;
};

/** "1000" -> "1,000"; leaves non-numeric values untouched. */
function formatAmount(value?: string) {
  if (!value) return null;
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) ? n.toLocaleString("en-US") : value;
}

/** Staggered entrance. Only runs when the user hasn't asked for reduced motion. */
const reveal = "motion-safe:animate-[fadeUp_0.55s_ease-out_both]";

export default function SuccessStage({
  uid,
  packageAmount,
  onReset,
}: SuccessStageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  const amount = formatAmount(packageAmount);

  // Move focus to the result so keyboard and screen-reader users land on it.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  async function copyUid() {
    try {
      await navigator.clipboard.writeText(uid);
      setCopied(true);
    } catch {
      /* clipboard unavailable (e.g. insecure context): fail silently */
    }
  }

  return (
    <StagePanel widthClassName="w-full max-w-[450px]">
      <div
        className="relative overflow-hidden py-5 text-center"
        role="status"
        aria-live="polite"
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-12 h-36 w-36 -translate-x-1/2 rounded-full bg-[#24a66a]/10 blur-3xl glow-breathe"
        />

        {/* Floating diamond confetti */}
        <div aria-hidden="true" className="confetti-layer">
          <span className="confetti cf1" />
          <span className="confetti cf2" />
          <span className="confetti cf3" />
          <span className="confetti cf4" />
          <span className="confetti cf5" />
          <span className="confetti cf6" />
        </div>

        {/* Success icon */}
        <div
          aria-hidden="true"
          className="relative mx-auto mb-5 flex h-19 w-19 items-center justify-center rounded-full bg-[#e8f8ef] badge-glow"
        >
          {/* Rings out twice, then settles */}
          <div className="absolute -inset-1.75 rounded-full border border-[#24a66a]/20 motion-safe:animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_2]" />

          <div className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-linear-to-br from-[#35c981] to-[#168451] text-white shadow-[0_5px_15px_#24a66a55] motion-safe:animate-[successPop_0.55s_cubic-bezier(0.16,1,0.3,1)_both]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M5 12.5L10 17L19 7"
                pathLength="1"
                className="motion-safe:[stroke-dasharray:1] motion-safe:[stroke-dashoffset:1] motion-safe:animate-[checkDraw_0.45s_0.35s_ease-out_both]"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className={reveal} style={{ animationDelay: "0.2s" }}>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mb-2 font-forged-base text-[25px] font-bold tracking-wider text-[#20875c] outline-none"
          >
            Top-up complete
          </h2>
          <p className="text-[13px] text-[#6b7a8f]">
            {amount ? `${amount} diamonds` : "Your diamonds"} will appear in
            your account within 1–2 hours.
          </p>
        </div>

        {/* Receipt */}
        <dl
          className={`relative mt-6 overflow-hidden rounded-xl border border-[#dce5f0] bg-[#f7faff] p-4 text-left ${reveal} receipt`}
          style={{ animationDelay: "0.35s" }}
        >
          <div className="flex items-center justify-between gap-3">
            <dt className="text-xs text-[#718096]">Player UID</dt>
            <dd className="flex items-center gap-2">
              <strong className="font-mono text-[13px] text-[#26364d]">
                {uid}
              </strong>
              <button
                type="button"
                onClick={copyUid}
                className="cursor-pointer rounded-md border border-[#dce5f0] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#4a5a72] transition-colors hover:bg-[#eef3fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24a66a]"
                aria-label={copied ? "UID copied" : "Copy player UID"}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </dd>
          </div>

          <div className="my-3 h-px bg-[#e2e9f1]" />

          <div className="flex items-center justify-between gap-3">
            <dt className="text-xs text-[#718096]">Package</dt>
            <dd className="flex items-center gap-1.5 text-[13px] font-bold text-[#26364d]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#2f8fe0]"
                fill="currentColor"
              >
                <path d="M12 21 2.5 9.5 6 3h12l3.5 6.5L12 21Z" />
              </svg>
              {amount ? `${amount} diamonds` : "—"}
            </dd>
          </div>
        </dl>

        {/* Action */}
        <div className={`mt-6 ${reveal}`} style={{ animationDelay: "0.5s" }}>
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-lg border border-[#344158] bg-linear-to-b from-[#28364f] to-[#111c32] px-8 py-2.5 text-[12px] font-bold tracking-[1px] text-white! shadow-[0_2px_0_#0a1222] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24a66a] active:translate-y-0.5 active:shadow-none"
          >
            Top up again
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes successPop {
          0% {
            opacity: 0;
            transform: scale(0.3) rotate(-20deg);
          }
          70% {
            transform: scale(1.15) rotate(5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0);
          }
        }

        @keyframes checkDraw {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ---- Background glow breath ---- */
        .glow-breathe {
          animation: glowBreathe 3.5s ease-in-out infinite alternate;
        }
        @keyframes glowBreathe {
          0%   { opacity: 0.7; transform: translateX(-50%) scale(0.9); }
          100% { opacity: 1;   transform: translateX(-50%) scale(1.15); }
        }

        /* ---- Success badge outer glow ---- */
        .badge-glow {
          animation: badgeGlow 2.4s ease-in-out infinite;
        }
        @keyframes badgeGlow {
          0%, 100% { box-shadow: 0 0 0 0 #24a66a00; }
          50%      { box-shadow: 0 0 0 6px #24a66a1a; }
        }

        /* ---- Floating diamond confetti ---- */
        .confetti-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .confetti {
          position: absolute;
          top: 40%;
          width: 8px;
          height: 8px;
          background: linear-gradient(135deg, #6fdcae 0%, #24a66a 100%);
          transform: rotate(45deg);
          border-radius: 1px;
          opacity: 0;
          animation: confettiFloat 4.5s ease-out infinite;
        }
        .cf1 { left: 12%; animation-delay: 0.2s;  }
        .cf2 { left: 28%; animation-delay: 1.3s;  width: 6px;  height: 6px;  }
        .cf3 { left: 46%; animation-delay: 0.7s;  width: 10px; height: 10px; }
        .cf4 { left: 62%; animation-delay: 2.1s;  width: 7px;  height: 7px;  }
        .cf5 { left: 78%; animation-delay: 1.7s;  }
        .cf6 { left: 90%; animation-delay: 0.5s;  width: 5px;  height: 5px;  }

        @keyframes confettiFloat {
          0% {
            transform: translateY(0) rotate(45deg) scale(0.4);
            opacity: 0;
          }
          15% { opacity: 0.85; }
          70% { opacity: 0.6; }
          100% {
            transform: translateY(120px) rotate(225deg) scale(0.9);
            opacity: 0;
          }
        }

        /* ---- Receipt shimmer sweep (one-shot) ---- */
        .receipt::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          transform: skewX(-18deg);
          animation: receiptShimmer 1.6s ease-out 0.6s both;
          pointer-events: none;
        }
        @keyframes receiptShimmer {
          to { left: 140%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .glow-breathe,
          .badge-glow,
          .confetti,
          .receipt::after {
            animation: none !important;
          }
          .confetti { opacity: 0; }
          .receipt::after { display: none; }
        }
      `}</style>
    </StagePanel>
  );
}

"use client";

import { useEffect, useState } from "react";
import StagePanel from "./StagePanel";

type ProcessingStageProps = {
  uid: string;
  packageAmount?: string;
};

const COUNT_DURATION_MS = 1800; // keep in sync with the progress bar (load_1.8s)

/**
 * Converts strings like these into a number:
 *  "520"         -> 520
 *  "1,060"       -> 1060
 *  "10k +2k"     -> 12000
 *  "2.5k"        -> 2500
 *  "100 + 10"    -> 110
 */
function parseAmount(value?: string): number {
  if (!value) return 0;

  const cleaned = value.replace(/,/g, ""); // drop thousands separators
  const matches = cleaned.matchAll(/(\d+(?:\.\d+)?)\s*([kKmM])?/g);

  let total = 0;
  for (const [, num, suffix] of matches) {
    const multiplier =
      suffix?.toLowerCase() === "k"
        ? 1_000
        : suffix?.toLowerCase() === "m"
          ? 1_000_000
          : 1;
    total += parseFloat(num) * multiplier;
  }

  return Math.round(total);
}

export default function ProcessingStage({
  uid,
  packageAmount,
}: ProcessingStageProps) {
  const target = parseAmount(packageAmount);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target <= 0) {
      setCount(0);
      return;
    }

    let frameId: number;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNT_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      setCount(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <StagePanel widthClassName="w-full max-w-[450px]">
      <div className="py-3 text-center" aria-live="polite">
        <h1 className="mb-1.75 text-center font-forged-base text-[17px] title-shimmer">
          PROCESSING TOPUP
        </h1>
        <p className="mb-5.5 text-center text-xs text-[#718096]">
          Top-up progress interface…
        </p>
        <div className="my-3 mb-5.5 wrap-break-word text-[20px] font-extrabold text-[#1d2c45]">
          {uid}
        </div>

        {/* Diamond icon with pulse + orbiting sparks */}
        <div className="diamond-wrap">
          <span className="orbit-spark os1" aria-hidden="true" />
          <span className="orbit-spark os2" aria-hidden="true" />
          <span className="orbit-spark os3" aria-hidden="true" />
          <div
            className="relative mx-auto mb-4 grid h-20 w-20 place-items-center rounded-[17px] text-[30px] text-white shadow-[0_7px_18px_#365dc744] diamond-core"
            aria-hidden="true"
          >
            <img src="/diamond.png" alt="" />
          </div>
        </div>

        <p className="text-xs text-[#617087]">
          <span className="text-base font-extrabold tabular-nums text-[#1d2c45]">
            {count.toLocaleString()}
          </span>
          <span className="text-sm font-bold tabular-nums text-[#7b8798]">
            {" "}/ {target.toLocaleString()}
          </span>{" "}
          Free-Fire diamonds
        </p>

        {/* Progress bar with shimmer + scan line */}
        <div className="relative my-4.5 mb-2 h-2 overflow-hidden rounded-[10px] bg-[#dce5f2] bar-track">
          <div className="h-full w-full origin-left animate-[load_1.8s_ease-in-out_forwards] rounded-[inherit] bg-[linear-gradient(90deg,#168bdc,#45b9ef)] bar-fill" />
          <span className="bar-scan" aria-hidden="true" />
        </div>

        <p className="my-2.5 mb-4.5 text-center text-[11px] leading-normal text-[#7b8798]">
          Local frontend animation only. No request is sent to Garena or any
          game service.
        </p>
      </div>

      <style jsx>{`
        /* ---- Title shimmer (same treatment as other stages) ---- */
        .title-shimmer {
          background: linear-gradient(
            100deg,
            #172033 0%,
            #172033 40%,
            #278fe0 50%,
            #172033 60%,
            #172033 100%
          );
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: titleShimmer 2.6s ease-in-out infinite;
        }
        @keyframes titleShimmer {
          0%, 100% { background-position: 150% 0; }
          50%      { background-position: -50% 0; }
        }

        /* ---- Diamond wrapper + orbiting sparks ---- */
        .diamond-wrap {
          position: relative;
          width: 80px;
          height: 80px;
          margin: 0 auto;
        }
        .diamond-core {
          animation: corePulse 1.8s ease-in-out infinite;
        }
        @keyframes corePulse {
          0%, 100% {
            box-shadow: 0 7px 18px #365dc744;
            transform: scale(1);
          }
          50% {
            box-shadow: 0 10px 26px #365dc788;
            transform: scale(1.05);
          }
        }

        .orbit-spark {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 6px;
          height: 6px;
          margin: -3px 0 0 -3px;
          background: #45b9ef;
          transform: rotate(45deg);
          border-radius: 1px;
          opacity: 0;
          box-shadow: 0 0 8px #45b9efaa;
          animation: orbitSpark 2.6s linear infinite;
        }
        .os1 { animation-delay: 0s;   }
        .os2 { animation-delay: -0.87s; }
        .os3 { animation-delay: -1.74s; }

        @keyframes orbitSpark {
          0% {
            transform: rotate(0deg) translateX(52px) rotate(45deg) scale(0.6);
            opacity: 0;
          }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% {
            transform: rotate(360deg) translateX(52px) rotate(45deg) scale(0.6);
            opacity: 0;
          }
        }

        /* ---- Progress bar shimmer + scan ---- */
        .bar-track {
          position: relative;
        }
        .bar-fill {
          position: relative;
          overflow: hidden;
        }
        .bar-fill::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(255, 255, 255, 0.55) 50%,
            transparent 100%
          );
          transform: translateX(-100%);
          animation: barShimmer 1.4s ease-in-out infinite;
        }
        @keyframes barShimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }

        .bar-scan {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 24px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.65),
            transparent
          );
          filter: blur(1px);
          animation: barScan 1.8s ease-in-out forwards;
        }
        @keyframes barScan {
          0%   { left: -24px; }
          100% { left: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .title-shimmer,
          .diamond-core,
          .orbit-spark,
          .bar-fill::after,
          .bar-scan {
            animation: none !important;
          }
          .title-shimmer {
            -webkit-text-fill-color: #172033;
            background: none;
          }
          .orbit-spark { opacity: 0; }
          .bar-scan { display: none; }
        }
      `}</style>
    </StagePanel>
  );
}
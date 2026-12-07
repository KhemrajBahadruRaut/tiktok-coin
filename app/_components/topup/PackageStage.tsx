"use client";

import type { PackageOption } from "./types";
import StagePanel from "./StagePanel";

type PackageStageProps = {
  uid: string;
  packages: PackageOption[];
  selected: number | null;
  hasSelection: boolean;
  onSelect: (id: number) => void;
  onStart: () => void;
  onChangeUid: () => void;
};

export default function PackageStage({
  uid,
  packages,
  selected,
  hasSelection,
  onSelect,
  onStart,
  onChangeUid,
}: PackageStageProps) {
  return (
    <StagePanel widthClassName="w-full max-w-[660px] ">
      <h1 className="mb-1.75 text-center font-forged-base text-[17px]">
        SELECT A PACKAGE
      </h1>
      <p className="mb-5.5 text-center text-xs text-[#718096]">
        Select a diamond package.
      </p>
      <div className="mb-3.5 rounded-[10px] border border-[#dce5f0] bg-[#f7faff] p-2.5 text-center text-[13px] font-extrabold uid-pulse">
        PLAYER UID: {uid}
      </div>
      <div className="mb-5 grid w-full grid-cols-4 gap-5">
        {packages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            style={{ animationDelay: `${index * 70}ms` }}
            className={`pkg-card transition-transform shadow-xl duration-300 ease-in-out hover:scale-102 relative min-h-20 w-30 cursor-pointer rounded-[11px] border bg-white px-1 pb-2.25 pt-3 text-[#26364d] ${selected === item.id ? "is-selected border-2 border-[#258ee0] bg-[#f0f8ff] shadow-[0_0_0_2px_#258ee018]" : "border-[#d6dfec]"} max-[390px]:min-h-26`}
            onClick={() => onSelect(item.id)}
            aria-pressed={selected === item.id}
          >
            {item.tag && (
              <span className="absolute left-1/2 -top-1.75 -translate-x-1/2 rounded-[3px] bg-[#e34c5d] px-1.25 py-0.5 text-[8px] font-black text-white tag-pop">
                {item.tag}
              </span>
            )}

            <div className="flex justify-center">
              <img
                src="/diamond.png"
                className="diamond-img transition-transform duration-300 ease-in-out hover:scale-109"
                width="80"
                alt=""
              />
            </div>
            <strong className="mx-auto mb-1.25 block max-w-21.25 rounded bg-[#e84c63] px-0.5 py-0.75 text-[11px] text-white">
              {item.amount}
            </strong>
            <small className="block text-[10px] text-[#68778b]">
              {item.label}
            </small>
          </button>
        ))}
      </div>
      <div className=" flex justify-center">
        <button
          className="topup-btn mt-4.5 cursor-pointer rounded border border-[#344158] rounded-[15px] bg-linear-to-b from-[#28364f] to-[#111c32] py-1.5 text-[10px] font-bold tracking-[.5px] text-white! px-10 shadow-[0_2px_0_#0a1222] transition-all duration-150 hover:brightness-125 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!hasSelection}
          onClick={onStart}
        >
          TOP-UP
        </button>
      </div>
      <button
        className="mx-auto mt-3.25 block cursor-pointer border-0 bg-transparent text-xs text-[#50708f] underline"
        onClick={onChangeUid}
      >
        Change player UID
      </button>

      <style jsx>{`
        /* ---- Card entrance stagger ---- */
        .pkg-card {
          animation: cardEnter 0.45s ease-out both;
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* ---- Selected card glow pulse ---- */
        .pkg-card.is-selected {
          animation:
            cardEnter 0.45s ease-out both,
            selectedGlow 2s ease-in-out infinite 0.45s;
        }

        @keyframes selectedGlow {
          0%, 100% {
            box-shadow: 0 0 0 2px #258ee018, 0 8px 22px -8px #258ee055;
          }
          50% {
            box-shadow: 0 0 0 4px #258ee033, 0 12px 28px -6px #258ee099;
          }
        }

        /* ---- Diamond image gentle float on hover ---- */
        .pkg-card:hover .diamond-img {
          animation: diamondFloat 1.4s ease-in-out infinite;
        }

        @keyframes diamondFloat {
          0%, 100% { transform: translateY(0) scale(1.09); }
          50%      { transform: translateY(-3px) scale(1.12); }
        }

        /* ---- Tag badge pop-in ---- */
        .tag-pop {
          animation: tagPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: 0.3s;
        }

        @keyframes tagPop {
          from { opacity: 0; transform: translate(-50%, 6px) scale(0.5); }
          to   { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }

        /* ---- UID strip subtle pulse ---- */
        .uid-pulse {
          animation: uidPulse 2.8s ease-in-out infinite;
        }

        @keyframes uidPulse {
          0%, 100% { box-shadow: 0 0 0 0 #258ee000; }
          50%      { box-shadow: 0 0 0 3px #258ee018; }
        }

        /* ---- TOP-UP button light sweep ---- */
        .topup-btn {
          position: relative;
          overflow: hidden;
        }
        .topup-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;
          width: 80%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent 0%,
            #ffffff4d 50%,
            transparent 100%
          );
          transform: skewX(-20deg);
          animation: btnSweep 3.5s ease-in-out infinite;
        }
        .topup-btn:disabled::before {
          display: none;
        }

        @keyframes btnSweep {
          0%, 60% { left: -150%; }
          100%    { left: 150%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pkg-card,
          .pkg-card.is-selected,
          .tag-pop,
          .uid-pulse,
          .topup-btn::before,
          .pkg-card:hover .diamond-img {
            animation: none !important;
          }
        }
      `}</style>
    </StagePanel>
  );
}
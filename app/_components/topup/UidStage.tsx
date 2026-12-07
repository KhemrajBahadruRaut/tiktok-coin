"use client";

import { User2 } from "lucide-react";
import StagePanel from "./StagePanel";

type UidStageProps = {
  uid: string;
  error: string;
  onUidChange: (uid: string) => void;
  onContinue: () => void;
};

export default function UidStage({
  uid,
  error,
  onUidChange,
  onContinue,
}: UidStageProps) {
  return (
    <StagePanel widthClassName="w-full max-w-[450px]">
      {/* Decorative animated background (diamonds + glow) */}
      <div className="diamond-bg" aria-hidden="true">
        <span className="diamond d1" />
        <span className="diamond d2" />
        <span className="diamond d3" />
        <span className="diamond d4" />
        <span className="diamond d5" />
        <span className="glow g1" />
        <span className="glow g2" />
      </div>

      <h1 className="mb-1.75 text-center font-forged-base text-[20px] tracking-wide title-shimmer">
        FREE FIRE DIAMOND TOP-UP
      </h1>
      <p className="pb-5 text-center text-sm text-[#718096]">
        Enter a player UID below
      </p>
      <label
        className="mb-2 block text-xs font-bold text-[#536174]"
        htmlFor="player-uid"
      >
        Player UID
      </label>
      <div className="relative">
        <User2
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7b8798]"
          aria-hidden="true"
        />
        <input
          id="player-uid"
          className="w-full rounded-[9px] border border-[#aebbd0] bg-white py-3.25 pl-10 pr-3.5 text-[15px] text-[#18243a] outline-none focus:border-[#278fe0] focus:shadow-[0_0_0_3px_#278fe022]"
          inputMode="numeric"
          autoComplete="off"
          maxLength={15}
          placeholder="USERNAME OR ID"
          value={uid}
          onChange={(event) =>
            onUidChange(event.target.value.replace(/\D/g, ""))
          }
        />
      </div>
      <p className="my-4! mb-2.5 text-center text-[11px] leading-normal text-[#7b8798]">
        Make sure to enter the correct Free Fire <br />
        Username/ID.
      </p>
      {error && (
        <p className=" text-center text-xs text-[#c0394b] pb-2" role="alert">
          {error}
        </p>
      )}
      <div className="mt-4 flex items-center justify-center gap-9">
        {[
          { name: "Facebook", url: "/facebook.png" },
          { name: "Google", url: "/google.png" },
          { name: "VK", url: "/vk.png" },
          { name: "WhatsApp", url: "/whatsapp.png" },
        ].map((social, index) => (
          <button
            key={social.name}
            type="button"
            aria-label={social.name}
            style={{ animationDelay: `${index * 120}ms` }}
            className="group flex cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white social-icon transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_5px_14px_#258ee033] active:scale-95"
          >
            <img
              src={social.url}
              alt={social.name}
              className="h-9 w-9 object-contain transition-transform duration-200 group-hover:rotate-3"
            />
          </button>
        ))}
      </div>

      <div className=" flex justify-center ">
        <button
          className="mt-4.5 cursor-pointer rounded border border-[#344158] rounded-[15px] bg-linear-to-b from-[#28364f] to-[#111c32] py-1.5 text-[10px] font-bold tracking-[.5px] text-white! px-10 shadow-[0_2px_0_#0a1222] transition-all duration-150 hover:brightness-125 active:translate-y-0.5 active:shadow-none topup-btn"
          onClick={onContinue}
        >
          CONTINUE
        </button>
      </div>

      <style jsx>{`
        .social-icon {
          opacity: 1;
          animation: socialEnter 0.5s ease-out both;
        }

        @keyframes socialEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* ---- Top-up title shimmer ---- */
        .title-shimmer {
          background: linear-gradient(
            100deg,
            currentColor 0%,
            currentColor 40%,
            #278fe0 50%,
            currentColor 60%,
            currentColor 100%
          );
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4.5s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%,
          100% {
            background-position: 150% 0;
          }
          50% {
            background-position: -50% 0;
          }
        }

        /* ---- Floating diamonds ---- */
        .diamond-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
          border-radius: inherit;
        }

        .diamond {
          position: absolute;
          width: 10px;
          height: 10px;
          background: linear-gradient(135deg, #7cc4ff, #278fe0);
          transform: rotate(45deg);
          border-radius: 2px;
          opacity: 0;
          animation: floatDiamond 7s ease-in-out infinite;
        }

        .d1 { left: 8%;  top: 90%; animation-delay: 0s;   }
        .d2 { left: 25%; top: 95%; animation-delay: 1.6s; width: 7px;  height: 7px;  }
        .d3 { left: 55%; top: 92%; animation-delay: 3.1s; width: 12px; height: 12px; }
        .d4 { left: 78%; top: 96%; animation-delay: 4.4s; width: 8px;  height: 8px;  }
        .d5 { left: 92%; top: 88%; animation-delay: 2.3s; width: 9px;  height: 9px;  }

        @keyframes floatDiamond {
          0% {
            transform: translateY(0) rotate(45deg) scale(0.6);
            opacity: 0;
          }
          15% { opacity: 0.75; }
          50% {
            transform: translateY(-220px) rotate(225deg) scale(1);
            opacity: 0.55;
          }
          85% { opacity: 0.25; }
          100% {
            transform: translateY(-440px) rotate(405deg) scale(0.6);
            opacity: 0;
          }
        }

        /* ---- Soft glows ---- */
        .glow {
          position: absolute;
          border-radius: 9999px;
          filter: blur(60px);
          opacity: 0.25;
          animation: glowPulse 6s ease-in-out infinite alternate;
        }
        .g1 {
          width: 180px;
          height: 180px;
          top: -60px;
          left: -50px;
          background: #278fe0;
          animation-delay: 0s;
        }
        .g2 {
          width: 220px;
          height: 220px;
          bottom: -80px;
          right: -60px;
          background: #7cc4ff;
          animation-delay: 2s;
        }

        @keyframes glowPulse {
          0%   { opacity: 0.15; transform: scale(0.9); }
          100% { opacity: 0.32; transform: scale(1.15); }
        }

        /* ---- Continue button glow ---- */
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
          animation: sweep 3.5s ease-in-out infinite;
        }

        @keyframes sweep {
          0%,
          60% { left: -150%; }
          100% { left: 150%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .social-icon,
          .diamond,
          .glow,
          .title-shimmer,
          .topup-btn::before {
            animation: none !important;
            opacity: 1;
            transition: none;
          }
          .title-shimmer {
            -webkit-text-fill-color: currentColor;
            background: none;
          }
          .diamond {
            opacity: 0;
          }
        }
      `}</style>
    </StagePanel>
  );
}

"use client";

import StagePanel from "./StagePanel";

export default function LoadingStage() {
  return (
    <StagePanel widthClassName="w-full max-w-[450px]">
      <div className="flex flex-col items-center py-5 text-center" role="status">
        {/* Diamond loader */}
        <div className="diamond-loader mb-4" aria-hidden="true">
          <span className="dl-ring" />
          <span className="dl-ring dl-ring-2" />
          <span className="dl-core" />
          <span className="dl-spark ds1" />
          <span className="dl-spark ds2" />
          <span className="dl-spark ds3" />
        </div>

        <h1 className="font-forged-base text-[17px] text-[#172033] loader-title">
          LOADING...
        </h1>
        <p className="mt-2 text-xs text-[#718096]">
          Please wait while the screen changes.
        </p>
      </div>

      <style jsx>{`
        /* ---- Diamond spinner ---- */
        .diamond-loader {
          position: relative;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
        }

        /* Rotating rings */
        .dl-ring {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 3px solid transparent;
          border-top-color: #278fe0;
          border-right-color: #dce5f2;
          animation: dlSpin 1.1s linear infinite;
        }
        .dl-ring-2 {
          inset: 8px;
          border-width: 2px;
          border-top-color: #7cc4ff;
          border-right-color: transparent;
          border-bottom-color: #dce5f2;
          animation: dlSpin 1.6s linear infinite reverse;
        }

        @keyframes dlSpin {
          to { transform: rotate(360deg); }
        }

        /* Center diamond */
        .dl-core {
          width: 14px;
          height: 14px;
          background: linear-gradient(135deg, #9fd3ff 0%, #278fe0 100%);
          transform: rotate(45deg);
          border-radius: 2px;
          box-shadow: 0 0 10px #278fe088;
          animation: dlPulse 1.4s ease-in-out infinite;
        }

        @keyframes dlPulse {
          0%, 100% { transform: rotate(45deg) scale(0.85); box-shadow: 0 0 6px #278fe066; }
          50%      { transform: rotate(45deg) scale(1.1);  box-shadow: 0 0 18px #278fe0cc; }
        }

        /* Tiny orbiting sparks */
        .dl-spark {
          position: absolute;
          width: 5px;
          height: 5px;
          background: #7cc4ff;
          transform: rotate(45deg);
          border-radius: 1px;
          opacity: 0.9;
          top: 50%;
          left: 50%;
          margin: -2.5px 0 0 -2.5px;
          animation: dlOrbit 2.4s linear infinite;
        }
        .ds1 { animation-delay: 0s;   }
        .ds2 { animation-delay: -0.8s; }
        .ds3 { animation-delay: -1.6s; }

        @keyframes dlOrbit {
          0% {
            transform: rotate(0deg) translateX(26px) rotate(45deg) scale(0.6);
            opacity: 0;
          }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% {
            transform: rotate(360deg) translateX(26px) rotate(45deg) scale(0.6);
            opacity: 0;
          }
        }

        /* ---- Title subtle shimmer ---- */
        .loader-title {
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

        @media (prefers-reduced-motion: reduce) {
          .dl-ring,
          .dl-core,
          .dl-spark,
          .loader-title {
            animation: none !important;
          }
          .loader-title {
            background: none;
            -webkit-text-fill-color: #172033;
          }
          .dl-spark { opacity: 0; }
        }
      `}</style>
    </StagePanel>
  );
}
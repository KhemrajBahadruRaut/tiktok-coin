"use client";

import { useEffect, useState } from "react";
import LoadingStage from "./_components/topup/LoadingStage";
import PackageStage from "./_components/topup/PackageStage";
import ProcessingStage from "./_components/topup/ProcessingStage";
import SuccessStage from "./_components/topup/SuccessStage";
import UidStage from "./_components/topup/UidStage";
import type { PackageOption } from "./_components/topup/types";

const PACKAGES: PackageOption[] = [
  { id: 1, amount: "800", label: "Diamonds" },
  { id: 2, amount: "1,500", label: "Diamonds" },
  { id: 3, amount: "2,500", label: "Diamonds" },
  { id: 4, amount: "3,500", label: "Diamonds" },
  { id: 5, amount: "6,000", label: "Diamonds" },
  { id: 6, amount: "9,000", label: "Diamonds" },
  { id: 7, amount: "10K + 2K", label: "Diamonds", tag: "BONUS" },
  { id: 8, amount: "40K + 30K", label: "Diamonds", tag: "OFFER" },
];

type PageStage = "uid" | "packages" | "processing" | "success";
type Stage = PageStage | "loading";

export default function GameTopUpDemo() {
  const [uid, setUid] = useState("");
  const [selected, setSelected] = useState<number | null>(2);
  const [stage, setStage] = useState<Stage>("uid");
  const [nextStage, setNextStage] = useState<PageStage | null>(null);
  const [error, setError] = useState("");

  const selectedPackage = PACKAGES.find((item) => item.id === selected);

  useEffect(() => {
    if (stage !== "processing") return;
    const timer = window.setTimeout(() => setStage("success"), 1800);
    return () => window.clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "loading" || !nextStage) return;
    const timer = window.setTimeout(() => {
      setStage(nextStage);
      setNextStage(null);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [stage, nextStage]);

  function transitionTo(destination: PageStage) {
    setNextStage(destination);
    setStage("loading");
  }

  function continueToPackages() {
    if (!/^\d{6,15}$/.test(uid.trim())) {
      setError("Enter a demo UID containing 6–15 digits.");
      return;
    }
    setError("");
    transitionTo("packages");
  }

  function startDemoTopUp() {
    if (!selectedPackage) return;
    transitionTo("processing");
  }

  function resetDemo() {
    transitionTo("uid");
    setSelected(2);
    setError("");
  }

  return (
    <main className="topup-page relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07142e] bg-[linear-gradient(180deg,rgba(3,10,27,.60),rgba(4,10,25,.88)),url('/free-fire-poster.png')] bg-cover bg-fixed bg-position-[center_18%] px-4 py-7 font-[Inter,system-ui,Arial,sans-serif] text-[#172033]">
      <div className="fx-layer" aria-hidden="true">
        <span className="fx-diamond f1" />
        <span className="fx-diamond f2" />
        <span className="fx-diamond f3" />
        <span className="fx-diamond f4" />
        <span className="fx-diamond f5" />
        <span className="fx-diamond f6" />
        <span className="fx-diamond f7" />
        <span className="fx-diamond f8" />
        <span className="fx-glow fg1" />
        <span className="fx-glow fg2" />
        <span className="fx-glow fg3" />
        <span className="fx-scan" />
      </div>

      <section className="relative z-10 w-full">
        <div className="mx-auto mb-8 w-70 text-center text-[31px] font-black italic tracking-[-1.5px] text-white [text-shadow:0_3px_16px_#000]">
          <img src="/nobg.png" alt="" className="block h-auto w-full logo-glow" />
        </div>

        <div className="mx-auto w-full">
          {stage === "loading" && <LoadingStage />}

          {stage === "uid" && (
            <UidStage
              uid={uid}
              error={error}
              onUidChange={(value) => {
                setUid(value);
                setError("");
              }}
              onContinue={continueToPackages}
            />
          )}

          {stage === "packages" && (
            <PackageStage
              uid={uid}
              packages={PACKAGES}
              selected={selected}
              hasSelection={Boolean(selectedPackage)}
              onSelect={setSelected}
              onStart={startDemoTopUp}
              onChangeUid={() => transitionTo("uid")}
            />
          )}

          {stage === "processing" && (
            <ProcessingStage uid={uid} packageAmount={selectedPackage?.amount} />
          )}

          {stage === "success" && (
            <SuccessStage
              uid={uid}
              packageAmount={selectedPackage?.amount}
              onReset={resetDemo}
            />
          )}
        </div>
        <div className="flex justify-center pt-2">
          <p className="mx-auto mt-3.5 w-full max-w-112.5 text-center text-[10px] text-[#a9b8d1]">
            Official Free Fire Player UID Verification Portal.
          </p>
        </div>
      </section>

      <style jsx>{`
        .fx-layer {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .fx-diamond {
          position: absolute;
          bottom: -20px;
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #9fd3ff 0%, #278fe0 60%, #1b6fc0 100%);
          transform: rotate(45deg);
          border-radius: 2px;
          opacity: 0;
          box-shadow: 0 0 12px #278fe088;
          animation: riseDiamond 9s linear infinite;
        }

        .f1 { left: 6%; animation-delay: 0s; }
        .f2 { left: 18%; animation-delay: 2.2s; width: 8px; height: 8px; animation-duration: 11s; }
        .f3 { left: 31%; animation-delay: 4.1s; width: 14px; height: 14px; animation-duration: 10s; }
        .f4 { left: 45%; animation-delay: 1.3s; width: 7px; height: 7px; animation-duration: 12s; }
        .f5 { left: 57%; animation-delay: 5.6s; width: 10px; height: 10px; animation-duration: 9.5s; }
        .f6 { left: 69%; animation-delay: 3.2s; width: 13px; height: 13px; animation-duration: 10.5s; }
        .f7 { left: 82%; animation-delay: 6.4s; width: 9px; height: 9px; animation-duration: 11.5s; }
        .f8 { left: 93%; animation-delay: 0.8s; width: 11px; height: 11px; animation-duration: 9s; }

        @keyframes riseDiamond {
          0% { transform: translateY(0) rotate(45deg) scale(0.5); opacity: 0; }
          10% { opacity: 0.85; }
          50% { transform: translateY(-55vh) rotate(225deg) scale(1); opacity: 0.7; }
          90% { opacity: 0.25; }
          100% { transform: translateY(-110vh) rotate(405deg) scale(0.5); opacity: 0; }
        }

        .fx-glow {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          opacity: 0.2;
          animation: glowBreath 8s ease-in-out infinite alternate;
        }
        .fg1 { width: 320px; height: 320px; top: -120px; left: -120px; background: #278fe0; }
        .fg2 { width: 380px; height: 380px; bottom: -160px; right: -140px; background: #7cc4ff; animation-delay: 2.5s; }
        .fg3 { width: 260px; height: 260px; top: 40%; left: 55%; background: #4f8cff; opacity: 0.12; animation-delay: 5s; }

        @keyframes glowBreath {
          0% { opacity: 0.14; transform: scale(0.9); }
          100% { opacity: 0.3; transform: scale(1.18); }
        }

        .fx-scan {
          position: absolute;
          top: -50%;
          left: -30%;
          width: 60%;
          height: 200%;
          background: linear-gradient(100deg, transparent 0%, rgba(124,196,255,.08) 45%, rgba(124,196,255,.16) 50%, rgba(124,196,255,.08) 55%, transparent 100%);
          transform: skewX(-18deg);
          animation: scanSweep 12s ease-in-out infinite;
        }

        @keyframes scanSweep {
          0% { transform: translateX(-40%) skewX(-18deg); opacity: 0; }
          15% { opacity: 1; }
          50% { transform: translateX(120%) skewX(-18deg); opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateX(240%) skewX(-18deg); opacity: 0; }
        }

        .logo-glow { animation: logoPulse 4.5s ease-in-out infinite; }
        @keyframes logoPulse {
          0%, 100% { filter: drop-shadow(0 0 6px #278fe055); }
          50% { filter: drop-shadow(0 0 20px #278fe0aa); }
        }

        @media (prefers-reduced-motion: reduce) {
          .fx-diamond, .fx-glow, .fx-scan, .logo-glow { animation: none !important; }
          .fx-diamond { opacity: 0; }
        }
      `}</style>
    </main>
  );
}

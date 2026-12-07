"use client";

import type { ReactNode } from "react";

type StagePanelProps = {
  widthClassName: string;
  children: ReactNode;
};

export default function StagePanel({
  widthClassName,
  children,
}: StagePanelProps) {
  return (
    <div
      className={`relative mx-auto rounded-[18px] border border-[#dce5f1] bg-[rgba(255,255,255,.97)] px-6 pb-7 pt-14 shadow-[0_24px_70px_#0007] max-[390px]:px-3.75 max-[390px]:pb-6 ${widthClassName}`}
    >
      <div
        className="absolute left-1/2 -top-7.5 m-0 grid h-14.5 w-14.5 -translate-x-1/2 place-items-center rounded-[17px] border-[3px] bg-[linear-gradient(145deg,#1a9cda,#4260d5_55%,#8b55d8)] text-[30px] text-white shadow-[0_7px_18px_#365dc744] [&>img]:h-full [&>img]:w-full [&>img]:rounded-[inherit] [&>img]:object-cover"
        aria-hidden="true"
      >
        <img src="/unnamed.webp" alt="" />
      </div>
      {children}
    </div>
  );
}

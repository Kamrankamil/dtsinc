"use client";

import { useRef } from "react";
import { Play } from "lucide-react";

export default function PlAiVideoFeature() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="demo" className="scroll-mt-24 grid gap-4 py-5 lg:grid-cols-2">
      <div className="relative overflow-hidden rounded-xl border border-violet-400/30 bg-[#0b1230]">
        <video
          ref={videoRef}
          className="aspect-video h-full max-h-[220px] w-full object-cover"
          controls
          preload="metadata"
          playsInline
          poster="/assets/plai%20ai%20hero%20background.png"
          aria-label="PL-AI concept demonstration video"
        >
          <source src="/assets/pl%20ai%20demo.mp4" type="video/mp4" />
          Your browser does not support the video element.
        </video>
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-fuchsia-400">
          Video
        </p>
        <h2 className="mt-1 text-2xl font-black leading-tight text-white">
          Meet PL-AI — The Future of Personal AI.
        </h2>
        <p className="mt-2 text-xs leading-5 text-indigo-100/75">
          Discover how artificial intelligence can learn human character,
          validate behaviour and create a trusted digital persona.
        </p>
        <button
          type="button"
          onClick={() => void videoRef.current?.play()}
          className="mt-3 inline-flex w-fit items-center gap-2 rounded-md bg-gradient-to-r from-rose-600 to-red-500 px-4 py-2 text-[10px] font-bold"
        >
          Watch Video <Play size={12} fill="currentColor" />
        </button>
      </div>
    </section>
  );
}

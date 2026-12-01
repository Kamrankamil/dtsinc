"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Play, Workflow, X } from "lucide-react";

type Video = {
  id: string;
  title: string;
  description: string;
  category: string;
  language: string;
  duration: string;
};

const filters = [
  { label: "All Videos", value: "all", icon: "play" },
  { label: "Flowchart", value: "Flowchart", icon: "workflow" },
  { label: "English", value: "English", icon: "en" },
  { label: "Japanese", value: "Japanese", icon: "jp" },
] as const;

function FilterIcon({ icon }: { icon: (typeof filters)[number]["icon"] }) {
  if (icon === "play") return <Play size={10} fill="currentColor" />;
  if (icon === "workflow") return <Workflow size={10} />;
  return <span className="rounded border border-indigo-200/50 px-1 text-[7px]">{icon.toUpperCase()}</span>;
}

export default function PlAiVideoGallery({ videos }: { videos: Video[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const filteredVideos = useMemo(
    () =>
      activeFilter === "all"
        ? videos
        : videos.filter(({ category, language }) => category === activeFilter || language === activeFilter),
    [activeFilter, videos],
  );

  useEffect(() => {
    const handlePopState = () => setActiveVideo(null);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openVideo = (video: Video) => {
    window.history.pushState({ plAiVideo: video.id }, "", window.location.href);
    setActiveVideo(video);
  };

  const closeVideo = () => {
    if (window.history.state?.plAiVideo) {
      window.history.back();
    } else {
      setActiveVideo(null);
    }
  };

  return (
    <>
      <div className="mt-3 flex flex-wrap gap-2">
        {filters.map(({ label, value, icon }) => {
          const count = value === "all"
            ? videos.length
            : videos.filter(({ category, language }) => category === value || language === value).length;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setActiveFilter(value)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[8px] font-semibold transition ${
                activeFilter === value
                  ? "border-fuchsia-400/70 bg-fuchsia-500/20 text-white"
                  : "border-violet-400/40 bg-[#171548]/80 text-indigo-100/80 hover:border-fuchsia-300/60"
              }`}
              aria-pressed={activeFilter === value}
            >
              <FilterIcon icon={icon} />
              {label} ({count})
            </button>
          );
        })}
      </div>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredVideos.map((video) => (
          <article
            key={video.id}
            className="overflow-hidden rounded-xl border border-violet-400/25 bg-[linear-gradient(145deg,rgba(49,39,112,0.42),rgba(12,18,53,0.88))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_18px_rgba(111,58,255,0.1)]"
          >
            <button
              type="button"
              onClick={() => openVideo(video)}
              className="group block w-full text-left"
              aria-label={`Play ${video.title}`}
            >
              <div
                className="relative aspect-video overflow-hidden bg-[#080d26] bg-cover bg-center"
                style={{ backgroundImage: `url(https://i.ytimg.com/vi/${video.id}/hqdefault.jpg)` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d26]/85 via-transparent to-[#070a25]/10" />
                <span className="absolute left-1/2 top-1/2 flex h-9 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-red-600 text-white shadow-[0_0_18px_rgba(239,68,68,0.65)] transition group-hover:scale-110">
                  <Play size={19} fill="currentColor" />
                </span>
                <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[8px] font-bold text-white">
                  {video.duration}
                </span>
              </div>
              <div className="p-2.5">
                <h3 className="text-[10px] font-bold text-white">{video.title}</h3>
                <p className="mt-0.5 min-h-7 text-[8px] leading-3 text-indigo-100/70">{video.description}</p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    <span className="rounded bg-violet-500/25 px-1.5 py-0.5 text-[7px] font-semibold text-violet-100">{video.category}</span>
                    <span className="rounded bg-indigo-400/20 px-1.5 py-0.5 text-[7px] font-semibold text-indigo-100">{video.language}</span>
                  </div>
                  <span className="shrink-0 text-[8px] font-semibold text-fuchsia-300">Play video</span>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
      {activeVideo && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-[#020516]/90 px-4 pb-4 pt-24 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={activeVideo.title}>
          <div className="relative max-h-[calc(100vh-7rem)] w-full max-w-3xl overflow-y-auto rounded-xl border border-violet-300/50 bg-[#0b1230] shadow-[0_0_40px_rgba(139,92,246,0.45)]">
            <button type="button" onClick={closeVideo} className="absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#080b25]/95 text-xl font-bold text-white shadow-[0_0_14px_rgba(0,0,0,0.8)] hover:border-fuchsia-300 hover:bg-fuchsia-600" aria-label="Close video">
              <X size={20} strokeWidth={2.5} />
            </button>
            <div className="flex min-h-11 items-center border-b border-violet-300/20 px-3 py-2 pr-14">
              <h2 className="text-xs font-bold text-white">{activeVideo.title}</h2>
            </div>
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a href="https://www.youtube.com/@IICMVTZ" target="_blank" rel="noreferrer" className="flex items-center justify-end gap-1 px-3 py-2 text-[9px] font-semibold text-fuchsia-300 hover:text-fuchsia-200">
              More videos on IICMVTZ <ArrowRight size={11} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

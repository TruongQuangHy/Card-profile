"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Play, X, Youtube } from "lucide-react";
import { PORTFOLIO_DATA, Project, YouTubeChannel } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";
import { soundFx } from "@/lib/sound";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Dialog } from "@/components/ui/Dialog";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";

type Filter = Project["category"];

interface LatestVideoInfo {
  videoId: string;
  title: string;
  publishedAt: string;
}

function formatPublishedDate(iso: string, lang: "vi" | "en"): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

const FILTERS: { id: Filter; vi: string; en: string }[] = [
  { id: "all", vi: "Tất cả", en: "All" },
  { id: "enterprise", vi: "Doanh nghiệp", en: "Enterprise" },
  { id: "realtime_ai", vi: "Thời gian thực", en: "Real-time" },
  { id: "mobile", vi: "Di động", en: "Mobile" },
  { id: "streaming", vi: "Streaming", en: "Streaming" },
  { id: "email_edm", vi: "HTML Email & EDM", en: "HTML Email & EDM" },
  { id: "ai_media", vi: "AI & Video", en: "AI & Video" },
];

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { lang } = usePortfolio();
  const reduced = useReducedMotion();
  const wide = project.featured && index < 2;

  return (
    <motion.li
      layout={!reduced}
      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={wide ? "md:col-span-2" : ""}
    >
      <button
        onClick={() => {
          soundFx.playClick();
          onOpen();
        }}
        onMouseEnter={() => soundFx.playHover()}
        aria-haspopup="dialog"
        className="group panel relative flex h-full w-full flex-col overflow-hidden text-left transition-colors duration-300 hover:border-line-strong"
      >
        {project.image && (
          <div className={`relative overflow-hidden border-b border-line bg-surface-2 ${wide ? "aspect-[21/9]" : "aspect-[16/9]"}`}>
            <Image
              src={project.image}
              alt=""
              fill
              sizes={wide ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 540px, 100vw"}
              className={`${
                project.imageFit === "contain" ? "object-contain p-6" : "object-cover"
              } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
            />
          </div>
        )}

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 font-mono text-[12px] text-muted">
            <span>{project.categoryLabel[lang]}</span>
            <span className="tabular">{project.period.replace("Present", lang === "vi" ? "Nay" : "Present")}</span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-fg-2 line-clamp-3">{project.tagline[lang]}</p>

          <p className="mt-4 text-sm text-muted">
            {project.role[lang]} · {project.clientOrOrg}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, wide ? 6 : 4).map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

export function Projects() {
  const { lang } = usePortfolio();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [videoModal, setVideoModal] = useState<{ channel: YouTubeChannel; video: LatestVideoInfo } | null>(null);
  const [latestVideos, setLatestVideos] = useState<Record<string, LatestVideoInfo>>(() => {
    const initial: Record<string, LatestVideoInfo> = {};
    PORTFOLIO_DATA.youtubeChannels.forEach((ch) => {
      initial[ch.channelId] = ch.fallbackLatestVideo;
    });
    return initial;
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/youtube/latest")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.channels) return;
        setLatestVideos((prev) => ({ ...prev, ...data.channels }));
      })
      .catch(() => {
        // Keep fallback metadata
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const list = useMemo(
    () => PORTFOLIO_DATA.projects.filter((p) => filter === "all" || p.category === filter),
    [filter]
  );
  const counts = useMemo(() => {
    const m: Record<string, number> = { all: PORTFOLIO_DATA.projects.length };
    PORTFOLIO_DATA.projects.forEach((p) => (m[p.category] = (m[p.category] ?? 0) + 1));
    return m;
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <SectionHeading
        id="projects-title"
        title={lang === "vi" ? "Dự án" : "Projects"}
        lead={
          lang === "vi"
            ? "Sản phẩm đang chạy thật: nhắn tin mã hóa, lưu trữ đám mây, cổng quản trị, hai ứng dụng cá nhân và hai hệ thống sản xuất kênh YouTube AI."
            : "Products running in production: encrypted chat, cloud storage, admin portals, two personal apps and two AI YouTube production studios."
        }
      />

      <div id="youtube-channels" className="mb-12 scroll-mt-24">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff0033]/15 text-[#ff3b5c]">
              <Youtube className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
              {lang === "vi" ? "Kênh YouTube đang xây dựng" : "YouTube Channels in Progress"}
            </h3>
          </div>
          <span className="font-mono text-xs text-muted">
            {lang === "vi" ? "2 kênh · Tự động hóa bằng AI" : "2 channels · AI-powered"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO_DATA.youtubeChannels.map((ch) => {
            const relatedProject = PORTFOLIO_DATA.projects.find((p) => p.id === ch.projectId);
            const latest = latestVideos[ch.channelId] ?? ch.fallbackLatestVideo;
            const publishedLabel = formatPublishedDate(latest.publishedAt, lang);
            return (
              <div
                key={ch.id}
                className="panel group relative flex flex-col justify-between overflow-hidden p-5 sm:p-6 transition-colors duration-300 hover:border-line-strong"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface-2">
                        <Image src={ch.logo} alt={ch.name} fill sizes="48px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="truncate font-display text-lg font-semibold tracking-tight text-fg">
                          {ch.name}
                        </h4>
                        <p className="truncate font-mono text-xs text-muted">
                          {ch.handle} · {ch.language[lang]}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-fg-2">
                      YouTube
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium text-accent">{ch.niche[lang]}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{ch.description[lang]}</p>

                  {/* Latest YouTube Long-Form Video Preview (opens popup modal) */}
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setVideoModal({ channel: ch, video: latest });
                    }}
                    className="group/vid mt-4 block w-full overflow-hidden rounded-2xl border border-line bg-surface-2 text-left transition-colors hover:border-line-strong"
                    aria-label={`${lang === "vi" ? "Mở popup xem video mới nhất" : "Open latest video"}: ${latest.title}`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <img
                        src={`https://i.ytimg.com/vi/${latest.videoId}/hqdefault.jpg`}
                        alt={latest.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/vid:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#ff0033] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {lang === "vi" ? "Video mới nhất" : "Latest video"}
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff0033]/95 text-white shadow-lg transition-transform duration-300 group-hover/vid:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <p className="min-w-0 truncate text-xs font-medium text-fg group-hover/vid:text-accent transition-colors" title={latest.title}>
                        {latest.title}
                      </p>
                      {publishedLabel && (
                        <span className="shrink-0 font-mono text-[11px] text-muted tabular">
                          {publishedLabel}
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ch.highlights[lang].map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playClick()}
                    className="btn btn-primary h-9 px-3.5 text-xs"
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    {lang === "vi" ? "Mở kênh YouTube" : "Open channel"}
                  </a>
                  {relatedProject && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setActive(relatedProject);
                      }}
                      className="btn btn-ghost h-9 px-3.5 text-xs"
                    >
                      {lang === "vi" ? "Chi tiết hệ thống" : "Pipeline details"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <LayoutGroup>
        <div role="tablist" aria-label={lang === "vi" ? "Lọc dự án" : "Filter projects"} className="mb-8 flex flex-wrap gap-1.5">
          {FILTERS.filter((f) => counts[f.id]).map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(f.id);
                  soundFx.playClick();
                }}
                className={`relative h-9 rounded-full px-4 text-sm font-medium transition-colors ${
                  selected ? "text-accent-ink" : "text-fg-2 hover:text-fg"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">
                  {f[lang]} <span className="tabular opacity-60">{counts[f.id]}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={filter === "all" ? i : 99} onOpen={() => setActive(p)} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <ProjectDetailModal project={active} onClose={() => setActive(null)} />

      <Dialog
        open={!!videoModal}
        onClose={() => setVideoModal(null)}
        labelledBy="yt-video-modal-title"
        className="flex max-h-[92dvh] max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line-strong bg-surface sm:rounded-3xl"
      >
        {videoModal && (
          <>
            <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface-2">
                  <Image
                    src={videoModal.channel.logo}
                    alt={videoModal.channel.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-muted">
                    {videoModal.channel.name} · {videoModal.channel.handle}
                  </p>
                  <h3 id="yt-video-modal-title" className="truncate font-display text-base font-semibold text-fg sm:text-lg">
                    {videoModal.video.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setVideoModal(null);
                }}
                className="icon-btn shrink-0"
                aria-label={lang === "vi" ? "Đóng video" : "Close video"}
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="bg-black">
              <div className="relative aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${videoModal.video.videoId}?autoplay=1&rel=0`}
                  title={videoModal.video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 sm:px-6">
              <span className="font-mono text-xs text-muted">
                {formatPublishedDate(videoModal.video.publishedAt, lang) || videoModal.channel.niche[lang]}
              </span>
              <a
                href={`https://www.youtube.com/watch?v=${videoModal.video.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary h-9 px-3.5 text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {lang === "vi" ? "Mở trên YouTube" : "Watch on YouTube"}
              </a>
            </footer>
          </>
        )}
      </Dialog>
    </section>
  );
}

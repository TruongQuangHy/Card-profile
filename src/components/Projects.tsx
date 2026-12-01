"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers, Play, Sparkles, X, Youtube } from "lucide-react";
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
  { id: "ai_media", vi: "AI & Video", en: "AI & Video" },
  { id: "enterprise", vi: "Doanh nghiệp", en: "Enterprise" },
  { id: "realtime_ai", vi: "Thời gian thực", en: "Real-time" },
  { id: "mobile", vi: "Di động", en: "Mobile" },
  { id: "streaming", vi: "Streaming", en: "Streaming" },
  { id: "email_edm", vi: "HTML Email & EDM", en: "HTML Email & EDM" },
];

function FlagshipProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang } = usePortfolio();
  const reduced = useReducedMotion();
  const vi = lang === "vi";

  return (
    <motion.li
      layout={!reduced}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="md:col-span-2"
    >
      <button
        type="button"
        onClick={() => {
          soundFx.playClick();
          onOpen();
        }}
        onMouseEnter={() => soundFx.playHover()}
        aria-haspopup="dialog"
        className="group panel-interactive grid w-full overflow-hidden text-left lg:grid-cols-[1.15fr_1fr]"
      >
        {/* Visual Stage */}
        <div className="relative min-h-[240px] overflow-hidden border-b border-line bg-surface-2 lg:min-h-[360px] lg:border-b-0 lg:border-r">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className={`${
                project.imageFit === "contain" ? "object-contain p-8" : "object-cover"
              } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

          {/* Floating Logo & Category Badge */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-ink/75 py-1 pl-1.5 pr-3 backdrop-blur-md">
              {project.logo && (
                <span className="relative h-6 w-6 overflow-hidden rounded-full border border-white/15 bg-surface-2">
                  <Image src={project.logo} alt="" fill sizes="24px" className="object-cover" />
                </span>
              )}
              <span className="font-mono text-[11px] font-medium text-fg">{project.categoryLabel[lang]}</span>
            </div>
            <span className="rounded-full border border-white/10 bg-ink/75 px-3 py-1 font-mono text-[11px] text-fg-2 backdrop-blur-md tabular">
              {project.period.replace("Present", vi ? "Nay" : "Present")}
            </span>
          </div>

          {/* Bottom Client Tag */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="rounded-lg border border-white/10 bg-ink/70 px-2.5 py-1 text-xs font-medium text-fg-2 backdrop-blur-md">
              {project.clientOrOrg}
            </span>
          </div>
        </div>

        {/* Editorial Content */}
        <div className="flex flex-col p-6 sm:p-8">
          <p className="font-mono text-xs text-accent">{project.role[lang]}</p>

          <h3 className="mt-2.5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-fg sm:text-[1.75rem]">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-fg-2 line-clamp-3">{project.tagline[lang]}</p>

          {/* Compact KPI Strip */}
          {project.stats.length > 0 && (
            <dl className="mt-6 grid grid-cols-3 gap-2">
              {project.stats.slice(0, 3).map((stat) => (
                <div
                  key={stat.label.en}
                  className="rounded-xl border border-line bg-surface-2/75 px-3 py-2.5 transition-colors group-hover:border-line-strong"
                >
                  <dd className="font-display text-sm font-semibold text-fg sm:text-[15px] truncate">{stat.value}</dd>
                  <dt className="mt-0.5 truncate text-[11px] text-muted">{stat.label[lang]}</dt>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 6).map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
              {project.techStack.length > 6 && (
                <span className="chip text-subtle">+{project.techStack.length - 6}</span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm font-medium text-fg-2 transition-colors group-hover:text-accent">
                {vi ? "Xem chi tiết kiến trúc" : "Inspect case study"}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-fg-2 transition-[background-color,border-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang } = usePortfolio();
  const reduced = useReducedMotion();
  const vi = lang === "vi";
  const topStat = project.stats[0];

  return (
    <motion.li
      layout={!reduced}
      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={() => {
          soundFx.playClick();
          onOpen();
        }}
        onMouseEnter={() => soundFx.playHover()}
        aria-haspopup="dialog"
        className="group panel-interactive flex h-full w-full flex-col overflow-hidden text-left"
      >
        {project.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-2">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 540px, 100vw"
              className={`${
                project.imageFit === "contain" ? "object-contain p-6" : "object-cover"
              } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/25 opacity-90" />

            <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
              {project.logo ? (
                <span className="relative h-9 w-9 overflow-hidden rounded-xl border border-white/15 bg-ink/80 shadow-md backdrop-blur-md">
                  <Image src={project.logo} alt="" fill sizes="36px" className="object-cover" />
                </span>
              ) : (
                <span className="rounded-lg border border-white/10 bg-ink/75 px-2.5 py-1 font-mono text-[11px] text-fg backdrop-blur-md">
                  {project.categoryLabel[lang]}
                </span>
              )}
              {topStat && (
                <span className="rounded-full border border-white/12 bg-ink/80 px-2.5 py-1 font-mono text-[11px] font-medium text-accent backdrop-blur-md">
                  {topStat.value}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3 font-mono text-[11.5px] text-muted">
            <span className="text-accent/90">{project.categoryLabel[lang]}</span>
            <span className="tabular">{project.period.replace("Present", vi ? "Nay" : "Present")}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-fg sm:text-[1.35rem]">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-fg-2 line-clamp-3">{project.tagline[lang]}</p>

          <p className="mt-3.5 text-xs text-muted">
            {project.role[lang]} · {project.clientOrOrg}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="chip text-subtle">+{project.techStack.length - 4}</span>
              )}
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-fg-2 transition-[background-color,border-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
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
  const vi = lang === "vi";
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
        title={vi ? "Dự án & Kênh AI" : "Selected Work & AI Studios"}
        lead={
          vi
            ? "Từ hệ thống nhắn tin mã hóa, lưu trữ đám mây, ứng dụng di động đến hai xưởng sản xuất kênh YouTube tự động hóa bằng AI."
            : "From encrypted real-time chat, cloud storage, and mobile apps to two end-to-end AI YouTube production studios."
        }
        aside={
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-fg-2 md:self-end">
            <Layers className="h-3.5 w-3.5 text-accent" />
            <span className="tabular">
              {PORTFOLIO_DATA.projects.length} {vi ? "dự án" : "projects"} · {PORTFOLIO_DATA.youtubeChannels.length}{" "}
              {vi ? "kênh YouTube" : "YouTube channels"}
            </span>
          </div>
        }
      />

      {/* ACT 1: YouTube AI Creator Studios — Cinema Stage */}
      <div id="youtube-channels" className="mb-16 scroll-mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#ff3b5c]/25 bg-[#ff0033]/12 text-[#ff4d6d]">
              <Youtube className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
                {vi ? "Xưởng nội dung YouTube AI đang vận hành" : "Live AI YouTube Studios"}
              </h3>
              <p className="text-xs text-muted">
                {vi
                  ? "Bấm vào poster để xem video dài mới nhất trực tiếp trong khung rạp chiếu."
                  : "Click any poster to watch the latest long-form episode in theater mode."}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] text-fg-2">
            <Sparkles className="h-3 w-3 text-accent" />
            {vi ? "Tự động đồng bộ từ YouTube" : "Auto-synced from YouTube"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PORTFOLIO_DATA.youtubeChannels.map((ch) => {
            const relatedProject = PORTFOLIO_DATA.projects.find((p) => p.id === ch.projectId);
            const latest = latestVideos[ch.channelId] ?? ch.fallbackLatestVideo;
            const publishedLabel = formatPublishedDate(latest.publishedAt, lang);

            return (
              <article key={ch.id} className="panel-interactive flex flex-col overflow-hidden">
                {/* Full-bleed Cinema Video Poster */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setVideoModal({ channel: ch, video: latest });
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className="group/vid relative block aspect-video w-full overflow-hidden border-b border-line bg-black text-left"
                  aria-label={`${vi ? "Mở popup xem video mới nhất" : "Open latest video"}: ${latest.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${latest.videoId}/hqdefault.jpg`}
                    alt={latest.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/vid:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-black/30 to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6002e] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      {vi ? "Video dài mới nhất" : "Latest episode"}
                    </span>
                    {publishedLabel && (
                      <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md tabular">
                        {publishedLabel}
                      </span>
                    )}
                  </div>

                  {/* Center Theater Play Trigger */}
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/vid:scale-110 group-hover/vid:border-[#ff4d6d] group-hover/vid:bg-[#e6002e]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>

                  {/* Bottom Overlaid Video Title */}
                  <div className="absolute inset-x-4 bottom-3.5">
                    <p className="line-clamp-2 font-display text-sm font-semibold leading-snug text-white drop-shadow sm:text-[15px]">
                      {latest.title}
                    </p>
                  </div>
                </button>

                {/* Channel Meta & Actions */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface-2 shadow-sm">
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
                  </div>

                  <p className="mt-4 text-sm font-medium text-accent">{ch.niche[lang]}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{ch.description[lang]}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ch.highlights[lang].map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                      <button
                        type="button"
                        onClick={() => {
                          soundFx.playClick();
                          setVideoModal({ channel: ch, video: latest });
                        }}
                        className="btn btn-primary h-10 px-4 text-xs"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {vi ? "Xem video mới nhất" : "Watch latest"}
                      </button>
                      <a
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="btn btn-ghost h-10 px-3.5 text-xs"
                      >
                        <Youtube className="h-3.5 w-3.5 text-[#ff4d6d]" />
                        {vi ? "Kênh YouTube" : "Channel"}
                      </a>
                      {relatedProject && (
                        <button
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            setActive(relatedProject);
                          }}
                          className="btn btn-ghost ml-auto h-10 px-3.5 text-xs"
                        >
                          {vi ? "Pipeline" : "Pipeline"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ACT 2: Engineering Projects Bento Grid */}
      <div>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
            {vi ? "Tất cả sản phẩm & hệ thống" : "Engineering Products & Systems"}
          </h3>

          <LayoutGroup>
            <div
              role="tablist"
              aria-label={vi ? "Lọc dự án" : "Filter projects"}
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1.5"
            >
              {FILTERS.filter((f) => counts[f.id]).map((f) => {
                const selected = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setFilter(f.id);
                      soundFx.playClick();
                    }}
                    className={`relative h-8 rounded-xl px-3.5 text-xs font-medium transition-colors sm:text-[13px] ${
                      selected ? "text-accent-ink" : "text-fg-2 hover:text-fg"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="project-filter"
                        className="absolute inset-0 rounded-xl bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">
                      {f[lang]} <span className="tabular opacity-65">{counts[f.id]}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) =>
              filter === "all" && p.featured && i < 2 ? (
                <FlagshipProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
              ) : (
                <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
              )
            )}
          </AnimatePresence>
        </ul>
      </div>

      <ProjectDetailModal project={active} onClose={() => setActive(null)} />

      {/* Theater Popup Modal for Long-Form YouTube Video */}
      <Dialog
        open={!!videoModal}
        onClose={() => setVideoModal(null)}
        labelledBy="yt-video-modal-title"
        className="flex max-h-[92dvh] max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-line-strong bg-surface shadow-[0_40px_100px_rgba(0,0,0,0.85)] sm:rounded-3xl"
      >
        {videoModal && (
          <>
            <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface-2">
                  <Image
                    src={videoModal.channel.logo}
                    alt={videoModal.channel.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-accent">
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
                aria-label={vi ? "Đóng video" : "Close video"}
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

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-2/60 px-5 py-3.5 sm:px-6">
              <span className="font-mono text-xs text-muted">
                {formatPublishedDate(videoModal.video.publishedAt, lang) || videoModal.channel.niche[lang]}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={videoModal.channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost h-9 px-3.5 text-xs"
                >
                  <Youtube className="h-3.5 w-3.5 text-[#ff4d6d]" />
                  {vi ? "Trang kênh" : "Channel"}
                </a>
                <a
                  href={`https://www.youtube.com/watch?v=${videoModal.video.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary h-9 px-3.5 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {vi ? "Mở trên YouTube" : "Watch on YouTube"}
                </a>
              </div>
            </footer>
          </>
        )}
      </Dialog>
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { CheckCircle2, Cpu, ExternalLink, Github, Layers, Wrench, X, Youtube } from "lucide-react";
import { Project } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";
import { soundFx } from "@/lib/sound";
import { Dialog } from "@/components/ui/Dialog";

type Tab = "overview" | "engineering" | "stack";

function Bullets({ items, accent }: { items: string[]; accent?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="relative flex items-start gap-3 text-[15px] leading-relaxed text-fg-2">
          <span
            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent ? "bg-accent" : "bg-subtle"}`}
            aria-hidden="true"
          />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetailModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { lang } = usePortfolio();
  const vi = lang === "vi";
  const [tab, setTab] = useState<Tab>("overview");
  const [shown, setShown] = useState<Project | null>(project);

  useEffect(() => {
    if (project) {
      setShown(project);
      setTab("overview");
    }
  }, [project]);

  const p = project ?? shown;
  const close = () => {
    soundFx.playClick();
    onClose();
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: vi ? "Tổng quan" : "Overview" },
    { id: "engineering", label: vi ? "Kiến trúc & Giải pháp" : "Engineering" },
    { id: "stack", label: vi ? "Công nghệ" : "Tech stack" },
  ];

  const isYoutubeLive = p?.liveUrl?.includes("youtube.com");

  return (
    <Dialog
      open={!!project}
      onClose={onClose}
      labelledBy="project-dialog-title"
      className="flex max-h-[92dvh] max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line-strong bg-surface shadow-[0_40px_100px_rgba(0,0,0,0.85)] sm:rounded-3xl"
    >
      {p && (
        <>
          <header className="relative flex items-start gap-4 border-b border-line bg-gradient-to-b from-surface-2/80 to-surface p-6 sm:p-7">
            {p.logo && (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-surface-2 shadow-md">
                <Image src={p.logo} alt="" fill sizes="56px" className="object-cover" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
                <span className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 text-accent">
                  {p.categoryLabel[lang]}
                </span>
                <span className="text-muted tabular">{p.period.replace("Present", vi ? "Nay" : "Present")}</span>
                {p.teamSize && (
                  <span className="text-subtle">
                    · {p.teamSize} {vi ? "người" : "people"}
                  </span>
                )}
              </div>
              <h2 id="project-dialog-title" className="mt-2 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                {p.title}
              </h2>
              <p className="mt-1 text-sm text-fg-2">
                {p.role[lang]} <span className="text-subtle">·</span> <span className="text-muted">{p.clientOrOrg}</span>
              </p>
            </div>
            <button onClick={close} className="icon-btn -mr-2 -mt-1 shrink-0" aria-label={vi ? "Đóng" : "Close"}>
              <X className="h-5 w-5" />
            </button>
          </header>

          <div role="tablist" aria-label={p.title} className="flex gap-1 border-b border-line bg-surface px-4 sm:px-6">
            {tabs.map((t) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  id={`ptab-${t.id}`}
                  role="tab"
                  aria-selected={selected}
                  aria-controls="ptab-panel"
                  onClick={() => {
                    soundFx.playClick();
                    setTab(t.id);
                  }}
                  className={`relative px-3.5 py-3.5 text-sm font-medium transition-colors ${
                    selected ? "text-fg" : "text-muted hover:text-fg-2"
                  }`}
                >
                  {t.label}
                  {selected && (
                    <motion.span
                      layoutId="project-tab-underline"
                      className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 480, damping: 38 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="ptab-panel"
            role="tabpanel"
            aria-labelledby={`ptab-${tab}`}
            className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-7"
            data-lenis-prevent
          >
            <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
              {tab === "overview" && (
                <div className="space-y-6">
                  {p.image && (
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface-2">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="820px"
                        className={p.imageFit === "contain" ? "object-contain p-8" : "object-cover"}
                      />
                    </div>
                  )}

                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {p.stats.map((s) => (
                      <div key={s.label.en} className="rounded-2xl border border-line bg-surface-2/80 p-4">
                        <dt className="text-xs text-muted">{s.label[lang]}</dt>
                        <dd className="mt-1 font-display text-xl font-semibold text-fg">{s.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="text-[15.5px] leading-relaxed text-fg-2">{p.description[lang]}</p>
                </div>
              )}

              {tab === "engineering" && (
                <div className="space-y-5">
                  <section className="rounded-2xl border border-line bg-surface-2/50 p-5 sm:p-6">
                    <h3 className="mb-3.5 flex items-center gap-2 font-display text-base font-semibold text-fg">
                      <Wrench className="h-4 w-4 text-muted" />
                      {vi ? "Bài toán & Thách thức" : "Challenges"}
                    </h3>
                    <Bullets items={p.challenges[lang]} />
                  </section>

                  <section className="rounded-2xl border border-line bg-surface-2/50 p-5 sm:p-6">
                    <h3 className="mb-3.5 flex items-center gap-2 font-display text-base font-semibold text-fg">
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                      {vi ? "Giải pháp triển khai" : "What I built"}
                    </h3>
                    <Bullets items={p.solutions[lang]} accent />
                  </section>

                  <section className="rounded-2xl border border-line bg-surface-2/50 p-5 sm:p-6">
                    <h3 className="mb-3.5 flex items-center gap-2 font-display text-base font-semibold text-fg">
                      <Layers className="h-4 w-4 text-accent" />
                      {vi ? "Điểm nhấn kiến trúc" : "Architecture highlights"}
                    </h3>
                    <Bullets items={p.architectureHighlights[lang]} accent />
                  </section>
                </div>
              )}

              {tab === "stack" && (
                <div className="rounded-2xl border border-line bg-surface-2/50 p-6">
                  <p className="mb-4 flex items-center gap-2 font-mono text-xs text-muted">
                    <Cpu className="h-3.5 w-3.5 text-accent" />
                    {vi ? `${p.techStack.length} công nghệ & công cụ sử dụng` : `${p.techStack.length} core technologies`}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.techStack.map((t) => (
                      <span
                        key={t}
                        className="inline-flex h-9 items-center rounded-xl border border-line-strong bg-surface px-3.5 font-mono text-xs font-medium text-fg"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {(p.githubUrl || p.liveUrl || p.apkDownload) && (
            <footer className="flex flex-wrap items-center gap-3 border-t border-line bg-surface-2/60 px-6 py-4 sm:px-7">
              {p.apkDownload && (
                <span className="text-xs text-muted sm:text-sm">
                  {vi ? "Có bản APK Android, liên hệ để nhận." : "Android APK available on request."}
                </span>
              )}
              <div className="ml-auto flex flex-wrap gap-2.5">
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-10 px-4 text-xs sm:text-sm">
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-10 px-4 text-xs sm:text-sm">
                    {isYoutubeLive ? <Youtube className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                    {isYoutubeLive
                      ? vi
                        ? "Xem kênh YouTube"
                        : "YouTube Channel"
                      : vi
                        ? "Xem trực tiếp"
                        : "Live site"}
                  </a>
                )}
              </div>
            </footer>
          )}
        </>
      )}
    </Dialog>
  );
}

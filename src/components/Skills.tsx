"use client";

import React from "react";
import { ArrowUpRight, Boxes, Code2, Film, Radio, Server, Smartphone, Sparkles } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { soundFx } from "@/lib/sound";

interface Group {
  icon: React.ComponentType<{ className?: string }>;
  title: { vi: string; en: string };
  primary: string[];
  also: string[];
  proof: { vi: string; en: string };
}

const AI_PIPELINE_STAGES = [
  { step: "01", vi: "Kịch bản & Bộ nhớ AI", en: "Scripting & Agent Memory", detail: ".agent_memory (TASTE/LESSON)" },
  { step: "02", vi: "Sinh đồ họa AI", en: "AI Visual Assets", detail: "Gemini AI + Playwright" },
  { step: "03", vi: "Giọng đọc & Word-Sync", en: "Local TTS & Alignment", detail: "OmniVoice · Kokoro · Whisper" },
  { step: "04", vi: "Kết xuất Video-as-Code", en: "Video-as-Code Render", detail: "Remotion 4.0 · Python · FFmpeg" },
  { step: "05", vi: "Kiểm định & Mastering", en: "Auto QA & Mastering", detail: "-14.0 LUFS · SEO · Schedule" },
];

const GROUPS: Group[] = [
  {
    icon: Code2,
    title: { vi: "Front-end & UI Systems", en: "Front-end & UI Systems" },
    primary: ["Vue 3", "Nuxt 3", "React 19", "Next.js", "TypeScript"],
    also: ["Tailwind CSS v4", "HTML Email / EDM (Outlook MSO/VML)", "Pinia", "Zustand", "TanStack Query", "TanStack Table", "Reka UI", "shadcn/ui", "Storybook", "Zod"],
    proof: { vi: "TBChat Web, TB Cloud Drive, TB Admin, EDM Studio, XEPO, TALIO", en: "TBChat Web, TB Cloud Drive, TB Admin, EDM Studio, XEPO, TALIO" },
  },
  {
    icon: Boxes,
    title: { vi: "Kiến trúc & Công cụ", en: "Architecture & Tooling" },
    primary: ["Feature-Sliced Design", "Nx Monorepo", "Vite"],
    also: ["Steiger", "Vitest", "Playwright", "LinguiJS", "Docker"],
    proof: { vi: "TB Cloud Drive: FSD 6 tầng kiểm soát bằng Steiger", en: "TB Cloud Drive: 6-layer FSD enforced with Steiger" },
  },
  {
    icon: Radio,
    title: { vi: "Thời gian thực", en: "Real-time" },
    primary: ["WebSockets", "WebRTC", "RxJS"],
    also: ["SSE", "Nitro proxy", "Optimistic UI"],
    proof: { vi: "TBChat Web: heartbeat, tự kết nối lại, chống trùng tin nhắn", en: "TBChat Web: heartbeat, auto-reconnect, no duplicate messages" },
  },
  {
    icon: Server,
    title: { vi: "Back-end & Dữ liệu", en: "Back-end & Data" },
    primary: ["NestJS", "Fastify", "Prisma", "PostgreSQL"],
    also: ["Redis", "BullMQ", "Supabase", "AWS S3", "MongoDB", "MySQL", "PHP"],
    proof: { vi: "NOAN: API NestJS 11, hàng đợi BullMQ, tải lên S3 presigned", en: "NOAN: NestJS 11 API, BullMQ queues, S3 presigned uploads" },
  },
  {
    icon: Smartphone,
    title: { vi: "Di động", en: "Mobile" },
    primary: ["React Native", "Expo"],
    also: ["NativeWind", "Reanimated", "expo-speech-recognition", "Hermes", "Capacitor"],
    proof: { vi: "NOAN và HyFlim: phát hành bản APK độc lập", en: "NOAN and HyFlim: shipped as standalone APKs" },
  },
  {
    icon: Film,
    title: { vi: "Media & Streaming", en: "Media & Streaming" },
    primary: ["HLS.js", "FFmpeg"],
    also: ["Adaptive bitrate", "Watch-history sync", "HyperFrames", "Audio ducking"],
    proof: { vi: "HyFlim (HLS web/mobile) & pipeline dựng phim tự động", en: "HyFlim (HLS web/mobile) & automated video pipelines" },
  },
];

export function Skills() {
  const { lang } = usePortfolio();
  const vi = lang === "vi";

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <SectionHeading
        id="skills-title"
        title={vi ? "Kỹ năng & Năng lực AI" : "Skills & Applied AI"}
        lead={
          vi
            ? "Mỗi nhóm kỹ năng đều gắn với sản phẩm đang chạy thật — từ phần mềm doanh nghiệp đến hệ thống sản xuất video tự động bằng AI."
            : "Every capability here is backed by shipped production systems — from enterprise apps to automated AI video pipelines."
        }
      />

      {/* Featured Applied AI & Video-as-Code Pipeline Card */}
      <Reveal className="panel relative mb-6 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.16),transparent_68%)]"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              {vi ? "Ứng dụng AI thực chiến · Video-as-Code" : "Applied AI · Video-as-Code"}
            </div>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-[1.65rem]">
              {vi
                ? "Tự động hóa trọn gói xưởng sản xuất 2 kênh YouTube bằng AI"
                : "End-to-End Automated AI Production for 2 YouTube Channels"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-2 sm:text-[15px]">
              {vi
                ? "Không dừng ở việc prompt rời rạc — tôi thiết kế kiến trúc pipeline có thể tái lập 100%, kiểm định chất lượng tự động và bộ nhớ AI tự tiến hóa cho Vẽ Chuyện Hoang Dã (30+ tập & Mega 60–80p) và CurioShift (Season 1 1080p 60fps)."
                : "Beyond ad-hoc prompting — I engineer deterministic, repeatable pipelines with automated QA gates and self-evolving agent memory powering Vẽ Chuyện Hoang Dã (30+ eps & 60–80m Mega) and CurioShift (Season 1 1080p 60fps)."}
            </p>
          </div>

          <a
            href="#youtube-channels"
            onClick={() => soundFx.playClick()}
            className="btn btn-ghost h-10 shrink-0 self-start px-4 text-xs"
          >
            {vi ? "Xem 2 kênh YouTube" : "See YouTube studios"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 5-Stage Pipeline Strip */}
        <ol className="relative mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {AI_PIPELINE_STAGES.map((stage) => (
            <li
              key={stage.step}
              className="rounded-2xl border border-line bg-surface-2/80 p-3.5 transition-colors hover:border-line-strong"
            >
              <span className="font-mono text-[11px] font-semibold text-accent">{stage.step}</span>
              <p className="mt-1 font-display text-sm font-semibold text-fg">{stage[lang]}</p>
              <p className="mt-1 font-mono text-[11px] text-muted">{stage.detail}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* 2-Column Engineering Capability Bento */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {GROUPS.map((g, i) => {
          const Icon = g.icon;
          return (
            <Reveal
              key={g.title.en}
              delay={Math.min(i, 3) * 0.04}
              className="panel group flex flex-col justify-between p-6 transition-colors duration-300 hover:border-line-strong"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent transition-colors group-hover:border-accent/35">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                    {g.title[lang]}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.primary.map((s) => (
                    <span
                      key={s}
                      className="inline-flex h-7 items-center rounded-lg border border-accent/25 bg-accent/10 px-2.5 font-mono text-xs font-semibold text-fg"
                    >
                      {s}
                    </span>
                  ))}
                  {g.also.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-line pt-3.5 text-xs leading-relaxed text-muted">
                {g.proof[lang]}
              </p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

import { NextResponse } from "next/server";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const revalidate = 1800; // Revalidate every 30 minutes

interface LatestVideo {
  channelId: string;
  videoId: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnail: string;
}

function decodeXml(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseLatestEntry(xml: string, channelId: string): LatestVideo | null {
  const entryMatch = xml.match(/<entry>([\s\S]*?)<\/entry>/);
  if (!entryMatch) return null;

  const entry = entryMatch[1];
  const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
  const title = entry.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? "";

  if (!videoId || !title) return null;

  return {
    channelId,
    videoId,
    title: decodeXml(title),
    publishedAt,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  };
}

export async function GET() {
  const results: Record<string, LatestVideo> = {};

  await Promise.all(
    PORTFOLIO_DATA.youtubeChannels.map(async (ch) => {
      try {
        const res = await fetch(
          `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(ch.channelId)}`,
          { next: { revalidate: 1800 } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const xml = await res.text();
        const parsed = parseLatestEntry(xml, ch.channelId);
        if (parsed) {
          results[ch.channelId] = parsed;
          return;
        }
      } catch {
        // Fall back to static latest video metadata if YouTube RSS is unreachable.
      }

      results[ch.channelId] = {
        channelId: ch.channelId,
        videoId: ch.fallbackLatestVideo.videoId,
        title: ch.fallbackLatestVideo.title,
        publishedAt: ch.fallbackLatestVideo.publishedAt,
        url: `https://www.youtube.com/watch?v=${ch.fallbackLatestVideo.videoId}`,
        thumbnail: `https://i.ytimg.com/vi/${ch.fallbackLatestVideo.videoId}/hqdefault.jpg`,
      };
    })
  );

  return NextResponse.json({ channels: results });
}


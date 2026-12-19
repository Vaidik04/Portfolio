"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { RELEASE_LINEAGE } from "@/data/atlas";
import { Badge } from "@/components/ds/Badge";
import { Timeline, type TimelineEntry } from "@/components/ds/Timeline";

export const ReleaseLineage: React.FC = () => {
  const items: TimelineEntry[] = RELEASE_LINEAGE.map((rel) => ({
    id: rel.appId,
    title: rel.appName,
    meta: `${rel.date} · ${rel.sourceRef}`,
    badge: <Badge accentColor={rel.accent}>{rel.version}</Badge>,
    accentColor: rel.accent,
    description: rel.summary,
    bullets: rel.changes,
    footer: (
      <>
        <Link
          href={`/projects/${rel.appId}`}
          className="inline-flex items-center gap-1 text-[#39D0BD] hover:underline"
        >
          <span>Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        {rel.playUrl && (
          <a
            href={rel.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#91A1B5] hover:text-[#F1F5F9] transition-colors"
          >
            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
            <span>Google Play</span>
          </a>
        )}
      </>
    ),
  }));

  return <Timeline items={items} />;
};

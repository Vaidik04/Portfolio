import React from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { RELEASE_LINEAGE } from "@/data/atlas";
import { Card } from "@/components/ds/Card";
import { Badge } from "@/components/ds/Badge";

export const ReleaseLineage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {RELEASE_LINEAGE.map((rel) => (
        <Card key={rel.appId} variant="standard" className="p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: rel.accent }}
                />
                <h4 className="text-lg font-heading font-bold text-[#F1F5F9]">{rel.appName}</h4>
              </div>
              <Badge accentColor={rel.accent}>{rel.version}</Badge>
            </div>

            <div className="text-[11px] font-mono text-[#687B92]">
              {rel.date} · {rel.sourceRef}
            </div>

            <p className="text-xs sm:text-sm text-[#91A1B5] font-sans leading-relaxed">
              {rel.summary}
            </p>

            <ul className="space-y-1.5 pt-1">
              {rel.changes.map((c) => (
                <li key={c} className="text-xs text-[#F1F5F9] font-sans flex items-start gap-2">
                  <span style={{ color: rel.accent }}>·</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-[#91A1B5]/12 flex items-center justify-between text-xs font-mono">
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
                className="inline-flex items-center gap-1.5 text-[#91A1B5] hover:text-[#F1F5F9]"
              >
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>Google Play</span>
              </a>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

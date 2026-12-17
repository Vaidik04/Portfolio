"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, FileCode } from "lucide-react";

export interface CodeBlockProps {
  filename: string;
  language?: string;
  code: string;
  repoName?: string;
  commitRef?: string;
  githubUrl?: string;
  highlightLines?: number[];
  explanation?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  filename,
  language = "kotlin",
  code,
  repoName,
  commitRef,
  githubUrl,
  highlightLines = [],
  explanation,
}) => {
  const [copied, setCopied] = useState(false);
  const lines = code.trimEnd().split("\n");
  const highlightSet = new Set(highlightLines);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl bg-[#070C15] border border-[#91A1B5]/20 overflow-hidden">
      {/* Header Bar */}
      <div className="px-4 py-2.5 bg-[#0C1524] border-b border-[#91A1B5]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode className="w-3.5 h-3.5 text-[#39D0BD] flex-shrink-0" aria-hidden="true" />
          <span className="text-[#F1F5F9] font-semibold truncate">{filename}</span>
          <span className="px-1.5 py-0.5 rounded bg-[#132238] text-[#65CFE5] text-[9px] uppercase">
            {language}
          </span>
          {repoName && (
            <span className="hidden sm:inline text-[#91A1B5] text-[10px]">
              · {repoName}
              {commitRef ? ` @ ${commitRef}` : ""}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#132238] hover:bg-[#1A2A40] text-[#91A1B5] hover:text-[#F1F5F9] transition-colors text-[10px]"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-[#39D0BD]" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#132238] hover:bg-[#1A2A40] text-[#F1F5F9] transition-colors text-[10px] cursor-pointer"
            aria-label={`Copy ${filename}`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#39D0BD]" aria-hidden="true" />
                <span className="text-[#39D0BD]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#91A1B5]" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Selectable Code Lines */}
      <div className="overflow-x-auto p-3 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed">
        <pre className="m-0">
          <code>
            {lines.map((line, i) => {
              const lineNum = i + 1;
              const isHighlighted = highlightSet.has(lineNum);
              return (
                <div
                  key={lineNum}
                  className={`flex gap-4 px-2 rounded ${
                    isHighlighted
                      ? "bg-[#39D0BD]/10 border-l-2 border-[#39D0BD]"
                      : "hover:bg-[#132238]/40"
                  }`}
                >
                  <span className="select-none w-6 text-right text-[#687B92] flex-shrink-0 tabular-mono">
                    {lineNum}
                  </span>
                  <span className="text-[#F1F5F9] whitespace-pre">{line || " "}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>

      {explanation && (
        <div className="px-4 py-2.5 bg-[#0C1524]/70 border-t border-[#91A1B5]/12 text-[11px] font-sans text-[#91A1B5] leading-relaxed">
          {explanation}
        </div>
      )}
    </div>
  );
};

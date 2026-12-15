import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#06080D] text-[#F8FAFC] flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="border-t border-b border-white/[0.08] py-12">
        <div className="text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] mb-3">
          404 / Route Not Found
        </div>
        <h1 className="swiss-display font-heading font-bold text-white">
          Page not found.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#94A3B8] font-sans max-w-lg leading-relaxed">
          The route you requested does not exist or has moved. Return to the main portfolio or browse the full engineering catalog.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="btn-chrome-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8FAFC] text-[#06080D] hover:bg-[#38BDF8] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="obsidian-glass inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-white font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8]" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono text-[#94A3B8] hover:text-white transition-colors"
          >
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

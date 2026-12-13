"use client";

import { useState } from 'react';
import Link from 'next/link';
import type { AnalyzedProductSummary } from '@/app/actions';
import KPICards from '@/components/KPICards';
import RiskRadar from '@/components/RiskRadar';
import ExecutiveConsole from '@/components/ExecutiveConsole';
import HistoricalTable from '@/components/HistoricalTable';
import { sanitizeCustomerQuote } from '@/lib/analyzer';
import { SAMPLE_ANALYSES } from '@/lib/demo';

const GITHUB_URL = 'https://github.com/mrinalepgp/reviewlens';

const idOf = (p: AnalyzedProductSummary) => p.id || p.url || p.title;

/**
 * Read-only version of the dashboard, filled with sample audits.
 * No login, no database and no paid API calls.
 */
export default function DemoConsole() {
  const analyses = SAMPLE_ANALYSES;
  const [activeAnalysisId, setActiveAnalysisId] = useState<string | null>(analyses[0] ? idOf(analyses[0]) : null);
  const [selectedProduct, setSelectedProduct] = useState<AnalyzedProductSummary | null>(null);
  const [marketplaceFilter, setMarketplaceFilter] = useState<'all' | 'flipkart' | 'meesho'>('all');

  const activeProduct = analyses.find((p) => idOf(p) === activeAnalysisId) ?? analyses[0] ?? null;
  const vernacular = activeProduct?.intelligence?.vernacularDecoder ?? [];

  return (
    <div className="min-h-screen lg:h-screen lg:max-h-screen lg:overflow-hidden flex flex-col bg-neutral-950 text-neutral-50 selection:bg-indigo-500/30">
      {/* Demo notice */}
      <div className="shrink-0 bg-amber-500/10 border-b border-amber-500/20 text-amber-200 text-[11px] sm:text-xs px-4 py-2 text-center">
        <span className="font-bold">Demo with sample data.</span>{' '}
        The products and reviews are invented, then processed by the real ReviewLens pipeline. No login and no paid API calls.
      </div>

      <header className="shrink-0 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md h-14">
        <div className="container mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-base shadow-[0_0_15px_rgba(79,70,229,0.5)]">
              R
            </div>
            <span className="text-base font-bold tracking-tight text-white">ReviewLens</span>
            <span className="text-[10px] font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 uppercase tracking-wider">Demo</span>
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-neutral-200 border border-white/10 hover:bg-white/5 transition-colors"
            >
              View code on GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 min-h-0 container mx-auto max-w-[1600px] w-full px-4 py-3 flex flex-col gap-2.5 lg:overflow-hidden">
        <div className="shrink-0">
          <h1 className="text-xl font-black tracking-tight text-white">Command Center</h1>
          <p className="text-[11px] text-neutral-400">
            Click <span className="text-indigo-400 font-semibold">Console</span> on any product to open the full report: defects, Hinglish decoder, fake-review check and money-loss estimate.
          </p>
        </div>

        <KPICards data={analyses} />

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
          <div className="col-span-12 lg:col-span-6 flex flex-col min-h-[320px] lg:min-h-0 lg:h-full">
            <HistoricalTable
              data={analyses}
              onSelectProduct={setSelectedProduct}
              onDeleteProduct={() => {}}
              onClearAll={() => {}}
              readOnly
              activeAnalysisId={activeAnalysisId}
              onInspectRadar={(id) => setActiveAnalysisId(id)}
              marketplaceFilter={marketplaceFilter}
              onMarketplaceFilterChange={setMarketplaceFilter}
            />
          </div>

          <div className="col-span-12 lg:col-span-6 flex flex-col min-h-0 lg:h-full gap-2.5">
            <div className="flex-[3] min-h-[320px] lg:min-h-0 flex flex-col">
              <RiskRadar
                results={analyses}
                activeProduct={activeProduct}
                onSelectProduct={setSelectedProduct}
                onSwitchActiveProduct={(id) => setActiveAnalysisId(id)}
              />
            </div>

            <div className="flex-[2] min-h-0 flex flex-col bg-white/[0.02] border border-white/10 rounded-2xl p-3 overflow-hidden">
              <div className="flex items-center gap-2 shrink-0 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Hinglish &amp; Benglish Decoder</h3>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">
                  {(activeProduct?.platform || 'unknown').toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto pr-1 flex flex-col gap-1.5">
                {vernacular.slice(0, 6).map((v, i) => (
                  <div key={i} className="bg-black/30 border border-white/5 rounded-xl p-2.5 flex flex-col gap-0.5 shrink-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[9px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">{v.businessImpactCategory || 'Quality'}</span>
                      <span className="text-[9px] text-neutral-500">{v.detectedLanguage || 'Hinglish'}</span>
                    </div>
                    <p className="text-xs text-neutral-200 font-serif italic leading-snug">&ldquo;{sanitizeCustomerQuote(v.rawVernacularText || v.originalTerm || '', activeProduct?.title)}&rdquo;</p>
                    <p className="text-[10px] text-emerald-400 font-mono">{v.englishMeaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {selectedProduct && (
        <ExecutiveConsole
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          userPlan="enterprise"
        />
      )}
    </div>
  );
}

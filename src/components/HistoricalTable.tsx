"use client";

import React, { useState } from 'react';
import type { AnalyzedProductSummary } from '@/app/actions';

type HealthStatus = 'safe' | 'warning' | 'critical';

function RiskBadge({ status }: { status: HealthStatus }) {
  switch (status) {
    case 'critical':
      return <span className="px-1.5 py-0.5 text-[9px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded whitespace-nowrap">Critical</span>;
    case 'warning':
      return <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded whitespace-nowrap">Warning</span>;
    case 'safe':
      return <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded whitespace-nowrap">Optimal</span>;
  }
}

export default function HistoricalTable({ 
  data, 
  onSelectProduct, 
  onDeleteProduct, 
  onClearAll,
  readOnly = false,
  activeAnalysisId,
  onInspectRadar,
  marketplaceFilter = 'all',
  onMarketplaceFilterChange
}: { 
  data: AnalyzedProductSummary[]; 
  onSelectProduct: (product: AnalyzedProductSummary) => void; 
  onDeleteProduct: (id: string) => void;
  onClearAll: () => void;
  /** Hide delete / clear controls (used by the public /demo page). */
  readOnly?: boolean;
  activeAnalysisId?: string | null;
  onInspectRadar?: (productId: string) => void;
  marketplaceFilter?: 'all' | 'flipkart' | 'meesho';
  onMarketplaceFilterChange?: (f: 'all' | 'flipkart' | 'meesho') => void;
}) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!data || data.length === 0) {
    return (
      <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-2">
          <svg className="w-8 h-8 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white">No products monitored yet</h3>
        <p className="text-neutral-400 text-sm max-w-md">Enter a Meesho or Flipkart URL to run your first AI audit and start building your historical catalog.</p>
      </div>
    );
  }

  const marketplaceFiltered = marketplaceFilter === 'all' ? data : data.filter(item => item.platform === marketplaceFilter);
  const filteredData = marketplaceFiltered.filter(item =>
    (item.title || 'Unknown').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.platform || 'Unknown').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.intelligence?.category || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-3.5 flex flex-col gap-2.5 h-full min-h-0 overflow-hidden">
      <div className="flex items-center justify-between shrink-0 gap-2">
        <div>
          <h2 className="text-xs font-bold text-white uppercase tracking-wider">Historical Catalog</h2>
          <p className="text-[10px] text-neutral-400">Click row to sync Defect Radar →</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {(['all', 'flipkart', 'meesho'] as const).map(f => (
            <button
              key={f}
              onClick={() => onMarketplaceFilterChange?.(f)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-all ${
                marketplaceFilter === f
                  ? f === 'flipkart' ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                    : f === 'meesho' ? 'bg-pink-500/20 text-pink-300 border-pink-500/40'
                    : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                  : 'bg-white/5 text-neutral-400 border-white/10 hover:border-white/20'
              }`}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative flex-1 min-w-[140px]">
          <svg className="w-3.5 h-3.5 absolute left-2.5 top-2 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search SKUs..."
            className="w-full bg-black/40 border border-white/10 rounded-lg pl-8 pr-3 py-1 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
        {!readOnly && (
        <button onClick={onClearAll} className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-[10px] font-semibold transition-colors flex items-center gap-1 shrink-0">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          Clear
        </button>
        )}
      </div>

      {/* Internal scrollable table wrapper */}
      <div className="w-full min-w-0 flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 pr-0.5">
        <table className="w-full table-fixed text-left text-sm text-neutral-400">
          <colgroup>
            <col style={{ width: '42%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '14%' }} />
            <col style={{ width: '12%' }} />
          </colgroup>
          <thead className="text-[10px] uppercase bg-neutral-950/90 backdrop-blur-sm sticky top-0 z-10 border-b border-white/10 text-neutral-400 tracking-wider">
            <tr>
              <th className="px-3 py-2 font-semibold text-left">Product</th>
              <th className="px-2 py-2 font-semibold text-left">Mkt</th>
              <th className="px-2 py-2 font-semibold text-left">Risk</th>
              <th className="px-2 py-2 font-semibold text-left">Loss/yr (est.)</th>
              <th className="px-2 py-2 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, idx) => {
              const itemKey = item.id || item.url || item.title || `${idx}`;
              const isActive = activeAnalysisId
                ? (item.id === activeAnalysisId || item.url === activeAnalysisId || item.title === activeAnalysisId)
                : (idx === 0);

              return (
                <tr
                  key={idx}
                  onClick={() => onInspectRadar?.(itemKey)}
                  className={`border-b border-white/5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-indigo-500/10 border-l-2 border-l-indigo-500'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Title — constrained, truncates */}
                  <td className="px-3 py-2 min-w-0">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {isActive && (
                          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        )}
                        <span
                          className="text-xs font-semibold text-white truncate block min-w-0"
                          title={item.title}
                        >
                          {item.title}
                        </span>
                      </div>
                      {item.intelligence?.category && (
                        <span className="text-[9px] text-emerald-400/80 font-mono uppercase tracking-wider truncate">
                          {item.intelligence.category}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Platform badge */}
                  <td className="px-2 py-2">
                    <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded border ${
                      item.platform === 'flipkart'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-pink-500/10 text-pink-400 border-pink-500/20'
                    }`}>
                      {item.platform === 'flipkart' ? 'FK' : 'ME'}
                    </span>
                  </td>

                  {/* Risk */}
                  <td className="px-2 py-2">
                    <div className="flex items-center gap-1">
                      <RiskBadge status={item.riskAssessment} />
                      <span className="text-[10px] font-mono font-bold text-neutral-300 shrink-0">
                        {item.intelligence?.executiveScorecard?.returnRiskScore ?? '—'}%
                      </span>
                    </div>
                  </td>

                  {/* Capital Protected */}
                  <td className="px-2 py-2 font-mono text-[10px] font-bold text-emerald-400">
                    ₹{(item.intelligence?.executiveScorecard?.estimatedCapitalProtected || 0).toLocaleString('en-IN')}
                  </td>

                  {/* Action — compact icon buttons */}
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); onSelectProduct(item); }}
                        className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 hover:underline whitespace-nowrap"
                        title="Open Executive Console"
                      >
                        Console
                      </button>
                      {item.id && !readOnly && (
                        <button
                          onClick={(e) => { e.stopPropagation(); onDeleteProduct(item.id!); }}
                          className="text-neutral-600 hover:text-rose-400 transition-colors shrink-0"
                          title="Delete"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-[10px] text-neutral-500 shrink-0 pt-1 border-t border-white/5">
        <span>Showing 1 to {filteredData.length} of {data.length} entries</span>
        <div className="flex gap-1">
          <button className="px-2 py-0.5 border border-white/10 rounded hover:bg-white/5 disabled:opacity-50" disabled>Prev</button>
          <button className="px-2 py-0.5 border border-white/10 rounded bg-white/10 text-white">1</button>
          <button className="px-2 py-0.5 border border-white/10 rounded hover:bg-white/5 disabled:opacity-50" disabled>Next</button>
        </div>
      </div>
    </div>
  );
}

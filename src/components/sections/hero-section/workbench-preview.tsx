'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type PreviewTab = 'issues' | 'network' | 'performance' | 'console';

const STAGES = [
  { num: '01', label: 'Start Testing', status: 'DONE' },
  { num: '02', label: 'Phase 1 Discovery', status: 'DONE' },
  { num: '03', label: 'Crucial Key Auth', status: 'DONE' },
  { num: '04', label: 'Phase 2 Probing', status: 'DONE' },
  { num: '05', label: 'Show Reporting', status: 'ACTIVE' },
  { num: '06', label: 'AI Doc Export', status: 'READY' },
];

const SAMPLE_FINDINGS = [
  {
    severity: 'HIGH',
    badgeClass:
      'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-800',
    tool: 'SQL Probe',
    title: 'Boolean-based SQL injection on query parameter `q`',
    endpoint: 'GET /rest/products/search?q=apple',
    cwe: 'CWE-89',
  },
  {
    severity: 'MEDIUM',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
    tool: 'Web Scanner',
    title: 'Missing Content-Security-Policy and X-Frame-Options headers',
    endpoint: 'GET /api/Users',
    cwe: 'CWE-693',
  },
  {
    severity: 'LOW',
    badgeClass:
      'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800',
    tool: 'Rust Fast Injector',
    title: 'Verbose stack trace exposed on malformed JSON payload',
    endpoint: 'POST /api/Feedbacks',
    cwe: 'CWE-209',
  },
];

const SAMPLE_NETWORK = [
  { method: 'GET', status: 200, url: '/rest/products/search?q=apple', tool: 'Live Proxy', latency: '18ms' },
  { method: 'POST', status: 401, url: '/rest/user/login', tool: 'Browser Explorer', latency: '42ms' },
  { method: 'POST', status: 200, url: '/rest/user/login (Crucial Key)', tool: 'Auth Exchange', latency: '51ms' },
  { method: 'GET', status: 200, url: '/api/BasketItems/14', tool: 'Fast Crawler', latency: '14ms' },
];

const SAMPLE_LOGS = [
  '[12:58:02] INFO  orchestrator   Phase 1 discovery finished (42 in-scope endpoints)',
  '[12:58:03] WARN  logic_router   HTTP 401 detected on /api/BasketItems -> pausing for Crucial Key',
  '[12:58:14] INFO  secret_vault   Ephemeral bearer token stored in Redis TTL (redacted in logs)',
  '[12:58:19] INFO  rust_inject    Probing 11 dynamic GET/POST candidates under ScopeGuard',
  '[12:58:26] INFO  k6_runner      Completed 250 VUs / 30s load profile (p95: 84ms, err: 0.0%)',
];

export default function WorkbenchPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('issues');

  return (
    <div className="w-full rounded-2xl border border-gray-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#0B0F17] text-left shadow-xl overflow-hidden">
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-500/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="h-4 w-px bg-gray-200 dark:bg-white/10" />
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-gray-800 dark:text-white/90">
              aisec workbench
            </span>
            <span className="rounded bg-gray-100 dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-gray-500 dark:text-gray-400">
              https://target.internal:17430
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            ScopeGuard Active
          </span>
          <span className="hidden sm:inline-flex rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-0.5 text-primary-600 dark:text-primary-300">
            SHOW_REPORTING
          </span>
        </div>
      </div>

      {/* 6-Stage Scan Stepper */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {STAGES.map((stage) => {
            const isActive = stage.status === 'ACTIVE';
            const isDone = stage.status === 'DONE';
            return (
              <div
                key={stage.num}
                className={cn(
                  'rounded-lg border px-2.5 py-2 text-xs transition-colors',
                  isActive
                    ? 'border-primary-500 bg-primary-50 text-primary-800 dark:border-primary-500/70 dark:bg-primary-500/15 dark:text-primary-200'
                    : isDone
                      ? 'border-emerald-300/80 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-300'
                      : 'border-gray-200 bg-white text-gray-500 dark:border-white/10 dark:bg-white/3 dark:text-gray-400'
                )}
              >
                <div className="flex items-center justify-between font-mono text-[10px] opacity-80">
                  <span>{stage.num}</span>
                  <span>{stage.status}</span>
                </div>
                <div className="mt-1 font-semibold truncate text-[11px]">
                  {stage.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] p-3">
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Verified Findings
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                12
              </span>
              <span className="font-mono text-[11px] text-orange-600 dark:text-orange-400">
                2 High · 4 Med
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] p-3">
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Discovered Endpoints
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                42
              </span>
              <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                11 Dynamic
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] p-3">
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              k6 p95 Latency
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                84ms
              </span>
              <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                0.0% Err
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] p-3">
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Crucial Key Mode
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                Ephemeral TTL
              </span>
              <span className="font-mono text-[11px] text-primary-500">
                AES-GCM
              </span>
            </div>
          </div>
        </div>

        {/* DevTools Inspector Panel */}
        <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#11161E] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between border-b border-gray-200 dark:border-white/10 px-3 pt-2">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'issues', label: 'Issues (12)' },
                  { id: 'network', label: 'Network (42)' },
                  { id: 'performance', label: 'Performance' },
                  { id: 'console', label: 'Console' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'px-3 py-2 text-xs font-medium border-b-2 transition-colors',
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="hidden sm:inline-block pb-1.5 font-mono text-[11px] text-gray-400">
              Inspector · Repeater · Decoder · Comparer
            </span>
          </div>

          <div className="p-3.5 min-h-[208px]">
            {activeTab === 'issues' && (
              <div className="space-y-2.5">
                {SAMPLE_FINDINGS.map((f) => (
                  <div
                    key={f.endpoint}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/3 px-3.5 py-2.5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold',
                            f.badgeClass
                          )}
                        >
                          {f.severity}
                        </span>
                        <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                          {f.tool} · {f.cwe}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-gray-800 dark:text-white/90">
                        {f.title}
                      </div>
                    </div>
                    <code className="shrink-0 rounded bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 px-2.5 py-1 font-mono text-[11px] text-gray-600 dark:text-gray-300">
                      {f.endpoint}
                    </code>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'network' && (
              <div className="space-y-2">
                {SAMPLE_NETWORK.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/3 px-3 py-2 text-xs font-mono"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="rounded bg-gray-200 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700 dark:text-gray-200">
                        {row.method}
                      </span>
                      <span
                        className={cn(
                          'text-[11px] font-semibold',
                          row.status >= 400
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        )}
                      >
                        {row.status}
                      </span>
                      <span className="truncate text-gray-700 dark:text-gray-200">
                        {row.url}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-gray-500 dark:text-gray-400">
                      <span>{row.tool}</span>
                      <span>{row.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-lg border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/3 p-3.5">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    Peak Throughput
                  </div>
                  <div className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                    1,480 req/s
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10">
                    <div className="h-1.5 w-4/5 rounded-full bg-primary-500" />
                  </div>
                </div>
                <div className="rounded-lg border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/3 p-3.5">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    Latency p50 / p95 / p99
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-gray-900 dark:text-white">
                    21ms / 84ms / 142ms
                  </div>
                  <div className="mt-2 text-[11px] text-emerald-600 dark:text-emerald-400">
                    Within SLA under 250 VUs
                  </div>
                </div>
                <div className="rounded-lg border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/3 p-3.5">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    Clamp Guardrails
                  </div>
                  <div className="mt-1 font-mono text-xs text-gray-700 dark:text-gray-300 space-y-1">
                    <div>MAX_K6_VUS = 2000</div>
                    <div>MAX_DURATION = 600s</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'console' && (
              <div className="rounded-lg bg-gray-950 p-3.5 font-mono text-[11px] leading-6 text-gray-300 space-y-0.5">
                {SAMPLE_LOGS.map((line, i) => (
                  <div key={i} className="truncate">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

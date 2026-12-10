'use client';

import Link from 'next/link';
import type React from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type ToolTabId = 'discovery' | 'probing' | 'vault' | 'load' | 'export';

interface Tab {
  id: ToolTabId;
  label: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function TabIcon({ id, active }: { id: ToolTabId; active: boolean }) {
  const cls = cn('w-5 h-5 shrink-0', active ? 'text-primary-500' : 'text-gray-400');
  const common = {
    className: cls,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (id) {
    case 'discovery':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18" />
        </svg>
      );
    case 'probing':
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.7-3.8" />
        </svg>
      );
    case 'vault':
      return (
        <svg {...common}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case 'load':
      return (
        <svg {...common}>
          <path d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z" />
        </svg>
      );
    case 'export':
      return (
        <svg {...common}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
        </svg>
      );
  }
}

function ToolPreviewPanel({ activeTab }: { activeTab: ToolTabId }) {
  return (
    <div className="w-full rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0D121B] p-5 sm:p-8 text-left shadow-lg">
      {activeTab === 'discovery' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 font-mono text-xs font-medium text-primary-600 dark:text-primary-300">
              Phase 1 · Discovery &amp; Proxy
            </div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Live Traffic Capture &amp; Multi-Source Site Map
            </h3>
            <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
              Route your browser through <code className="font-mono text-primary-500">127.0.0.1:17488</code>,
              let Playwright click through SPA routes, run the Rust fast crawler,
              or import Burp XML / HAR captures into one canonical endpoint tree.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3">
                <div className="font-mono text-[11px] text-gray-400">PROXY PORT</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-gray-800 dark:text-white">:17488</div>
              </div>
              <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3">
                <div className="font-mono text-[11px] text-gray-400">MAX CAPTURE</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-gray-800 dark:text-white">500 events</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#11161E] p-4 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-[11px] text-gray-400 pb-2 border-b border-gray-200 dark:border-white/10">
              <span>CAPTURED SITE MAP (IN-SCOPE)</span>
              <span className="text-emerald-600 dark:text-emerald-400">● Recording</span>
            </div>
            {[
              { m: 'GET', c: '200', u: '/rest/products/search?q=juice', s: 'rust-proxy', t: 'DYNAMIC' },
              { m: 'POST', c: '200', u: '/api/Users', s: 'playwright', t: 'JSON BODY' },
              { m: 'GET', c: '401', u: '/api/BasketItems/9', s: 'rust-discover', t: 'AUTH WALL' },
              { m: 'PUT', c: '200', u: '/api/Feedbacks/42', s: 'har-import', t: 'ID SEGMENT' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white dark:bg-black/30 border border-gray-100 dark:border-white/5 px-3 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="rounded bg-gray-200 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-gray-700 dark:text-gray-200">
                    {item.m}
                  </span>
                  <span className={item.c === '401' ? 'text-amber-500 font-bold' : 'text-emerald-500 font-bold'}>
                    {item.c}
                  </span>
                  <span className="truncate text-gray-700 dark:text-gray-200">{item.u}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-gray-400">{item.s}</span>
                  <span className="rounded bg-primary-500/10 text-primary-600 dark:text-primary-300 px-1.5 py-0.5">
                    {item.t}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'probing' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-600 dark:text-orange-300">
              Phase 2 · LogicRouter + Runners
            </div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Deterministic Endpoint Routing &amp; SQL Probing
            </h3>
            <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
              Static assets are filtered out automatically. Query parameters,
              JSON bodies, and ID path segments are dispatched to SQLMap, the
              Rust fast injector, and OWASP ZAP—clamped by server risk limits.
            </p>
            <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3 font-mono text-[11px] text-gray-600 dark:text-gray-300 space-y-1">
              <div>AISEC_MAX_SQLMAP_RISK = 1</div>
              <div>AISEC_MAX_SQLMAP_LEVEL = 1</div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-2.5">
            {[
              {
                sev: 'CRITICAL',
                cls: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300',
                title: 'SQL Injection (Error & Boolean-based)',
                detail: 'Parameter `q` at /rest/products/search verified by sqlmap + rust-inject',
              },
              {
                sev: 'HIGH',
                cls: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
                title: 'Broken Object Level Authorization Check',
                detail: 'ID path /api/BasketItems/9 returned user record with swapped bearer token',
              },
              {
                sev: 'MEDIUM',
                cls: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
                title: 'Permissive CORS & Missing Security Headers',
                detail: 'Reported by OWASP ZAP passive/active rule normalization',
              },
            ].map((finding, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#11161E] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('rounded px-2 py-0.5 font-mono text-[10px] font-bold', finding.cls)}>
                    {finding.sev}
                  </span>
                  <span className="font-mono text-[11px] text-gray-400">
                    Deduplicated · Evidence Attached
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-gray-800 dark:text-white">
                  {finding.title}
                </div>
                <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {finding.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'vault' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 font-mono text-xs font-medium text-amber-600 dark:text-amber-300">
              State · WAITING_CRUCIAL_KEY
            </div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Automated Auth Pause &amp; AES-256-GCM Vault
            </h3>
            <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
              When Phase 1 hits 401/403 responses or password forms, the
              pipeline pauses cleanly so you can supply Bearer tokens, cookies,
              or login credentials—ephemeral in Redis or encrypted in Postgres.
            </p>
          </div>
          <div className="lg:col-span-7 rounded-xl border border-amber-500/30 bg-amber-50/40 dark:bg-[#11161E] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-800 dark:text-white">
                Crucial Key Required to Continue Phase 2
              </span>
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                401 Triggered
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border-2 border-primary-500 bg-white dark:bg-black/30 p-3">
                <div className="font-semibold text-gray-800 dark:text-white">Ephemeral (Redis TTL)</div>
                <div className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                  Encrypted in memory and wiped immediately after scan completion.
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/3 p-3">
                <div className="font-semibold text-gray-800 dark:text-white">Persistent Vault</div>
                <div className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                  AES-256-GCM encrypted project key reusable across future scans.
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-gray-950 px-3 py-2 font-mono text-[11px] text-gray-300">
              Authorization: Bearer <span className="text-primary-400">***REDACTED***</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'load' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-300">
              Runner · k6 Load Engine
            </div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Scope-Clamped High-Concurrency Benchmarking
            </h3>
            <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
              Auto-generates k6 scripts against verified endpoints inside your
              authorized scope. Configurable ramp steps, virtual users, and
              timeouts keep staging targets safe while exposing bottlenecks.
            </p>
          </div>
          <div className="lg:col-span-7 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#11161E] p-4 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg bg-white dark:bg-black/30 border border-gray-100 dark:border-white/5 p-3">
                <div className="text-[11px] text-gray-400">Virtual Users</div>
                <div className="mt-1 font-mono text-base font-bold text-gray-800 dark:text-white">500 VUs</div>
              </div>
              <div className="rounded-lg bg-white dark:bg-black/30 border border-gray-100 dark:border-white/5 p-3">
                <div className="text-[11px] text-gray-400">p95 Response</div>
                <div className="mt-1 font-mono text-base font-bold text-gray-800 dark:text-white">84.2 ms</div>
              </div>
              <div className="rounded-lg bg-white dark:bg-black/30 border border-gray-100 dark:border-white/5 p-3">
                <div className="text-[11px] text-gray-400">Failed Reqs</div>
                <div className="mt-1 font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">0.00%</div>
              </div>
            </div>
            <div className="rounded-lg bg-gray-950 p-3 font-mono text-[11px] text-gray-300 space-y-1">
              <div className="text-gray-500">// Clamped by ScopeGuard.clamp_k6_params()</div>
              <div>http_req_duration...: avg=34.1ms min=6.2ms med=21.8ms p(90)=68.4ms p(95)=84.2ms</div>
              <div>http_reqs...........: 44,400 (1,480/s) · checks: 100.00% passed</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'export' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 font-mono text-xs font-medium text-primary-600 dark:text-primary-300">
              Stage 06 · AI Report Builder
            </div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Grounded Multi-Format Document Export
            </h3>
            <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
              Synthesizes executive summaries, CVSS/severity tables, HTTP
              evidence, and remediation guidance using your own OpenAI-compatible
              or local Ollama endpoint in English or Bahasa Indonesia.
            </p>
          </div>
          <div className="lg:col-span-7 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#11161E] p-4 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-primary-500 bg-primary-500/10 p-2.5 font-mono text-center font-semibold text-primary-600 dark:text-primary-300">
                Markdown (.md)
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30 p-2.5 font-mono text-center font-semibold text-gray-700 dark:text-gray-200">
                PDF (ReportLab)
              </div>
              <div className="rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30 p-2.5 font-mono text-center font-semibold text-gray-700 dark:text-gray-200">
                Word (.docx)
              </div>
            </div>
            <div className="rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30 p-3.5 text-xs space-y-1.5">
              <div className="font-mono text-[11px] text-gray-400">
                exports/doc_9adf02f307d7.pdf · Language: id / en
              </div>
              <div className="font-semibold text-gray-800 dark:text-white">
                # Security &amp; Performance Audit Report
              </div>
              <p className="text-gray-500 dark:text-gray-400 leading-5">
                1. Executive Summary — 12 verified findings across 42 endpoints
                (2 High, 4 Medium). Peak throughput reached 1,480 req/s with
                84.2ms p95 latency...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AIToolsTabs() {
  const [activeTab, setActiveTab] = useState<ToolTabId>('discovery');

  const tabs: Tab[] = [
    {
      id: 'discovery',
      label: 'Discovery & Proxy',
      icon: <TabIcon id="discovery" active={activeTab === 'discovery'} />,
      title: 'Capture live traffic and build a complete site map',
      description:
        'Combine Playwright browser automation, a fast Rust crawler, live HTTP/CONNECT proxy interception on port 17488, and HAR/Burp traffic imports.',
    },
    {
      id: 'probing',
      label: 'Security Probing',
      icon: <TabIcon id="probing" active={activeTab === 'probing'} />,
      title: 'Route dynamic parameters straight to SQL & web probes',
      description:
        'LogicRouter classifies query strings, JSON bodies, and ID path segments for SQLMap, the Rust fast injector, and OWASP ZAP while skipping static assets.',
    },
    {
      id: 'vault',
      label: 'Crucial Key Vault',
      icon: <TabIcon id="vault" active={activeTab === 'vault'} />,
      title: 'Handle authenticated targets without leaking secrets',
      description:
        'Pause automatically at HTTP 401/403 boundaries to supply Ephemeral Redis TTL tokens or AES-256-GCM encrypted project credentials with log redaction.',
    },
    {
      id: 'load',
      label: 'k6 Load Engine',
      icon: <TabIcon id="load" active={activeTab === 'load'} />,
      title: 'Benchmark concurrency and latency under strict guardrails',
      description:
        'Execute k6 load profiles directly against discovered endpoints with server-enforced VU and duration limits, then inspect p50/p95/p99 percentiles.',
    },
    {
      id: 'export',
      label: 'AI Doc Export',
      icon: <TabIcon id="export" active={activeTab === 'export'} />,
      title: 'Turn verified findings into polished audit reports',
      description:
        'Connect your preferred AI endpoint (including local Ollama) to draft structured security & performance reports and download as .md, .pdf, or .docx.',
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section id="tools" className="py-14 md:py-28 dark:bg-dark-primary">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 dark:text-white/90 text-3xl md:text-title-lg">
            All the <span className="text-primary-500">Security Tools</span> you
            need, at your Fingertips.
          </h2>
          <p className="max-w-2xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Every stage from live proxy capture to SQL injection probing, k6
            load testing, and AI-assisted report export works together inside
            one self-hosted workbench.
          </p>
        </div>

        <div className="max-w-[1008px] mx-auto">
          <div>
            {/* Tab Navigation */}
            <div className="overflow-x-auto custom-scrollbar mx-auto max-w-fit relative">
              <div className="flex gap-2 min-w-max rounded-full bg-gray-100 dark:bg-white/5 p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center h-12 gap-2 px-4 py-3 text-sm font-medium transition-colors duration-200 rounded-full ${
                      activeTab === tab.id
                        ? 'bg-white dark:text-white/90 dark:bg-white/10 text-gray-800 shadow-xs'
                        : 'text-gray-500 dark:text-gray-400 bg-transparent hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                  >
                    {tab.icon}
                    <span className="truncate">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-4 sm:p-6 tab-img-bg overflow-hidden rounded-4xl mt-8">
              <div className="p-2 sm:p-3 tab-img-overlay">
                <ToolPreviewPanel activeTab={currentTab.id} />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-8 text-center">
              <h3 className="mb-2 text-xl font-bold text-gray-800 dark:text-white/90">
                {currentTab.title}
              </h3>
              <p className="max-w-xl mx-auto mb-6 text-sm leading-6 text-gray-500 dark:text-gray-400">
                {currentTab.description}
              </p>
              <Link
                href="/#install"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white transition-colors rounded-full bg-primary-500 hover:bg-primary-600"
              >
                Deploy with Docker
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

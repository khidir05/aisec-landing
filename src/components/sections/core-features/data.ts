export type FeatureIconKey =
  | 'pipeline'
  | 'proxy'
  | 'scanner'
  | 'vault'
  | 'load'
  | 'export';

export interface CoreFeature {
  title: string;
  description: string;
  iconKey: FeatureIconKey;
}

export const CORE_FEATURES: CoreFeature[] = [
  {
    title: 'Logic-Driven 6-Stage Pipeline',
    description:
      'Deterministic state machine & LogicRouter automatically route discovered endpoints from Phase 1 crawling through Crucial Key auth, Phase 2 probing, and normalization.',
    iconKey: 'pipeline',
  },
  {
    title: 'Rust HTTP/CONNECT Live Proxy',
    description:
      'Built-in intercepting proxy on port 17488 captures live site maps and in-scope browser traffic with constant-time token verification and automatic secret redaction.',
    iconKey: 'proxy',
  },
  {
    title: 'Multi-Engine Security Probing',
    description:
      'Combines headless Playwright exploration, OWASP ZAP scanning, Rust fast crawler/injector, and SQLMap probing in isolated runner containers.',
    iconKey: 'scanner',
  },
  {
    title: 'Crucial Key Secret Governance',
    description:
      'Pauses on HTTP 401/403 walls or login redirects to accept Ephemeral Redis TTL credentials (wiped post-scan) or AES-256-GCM encrypted Persistent keys.',
    iconKey: 'vault',
  },
  {
    title: 'High-Concurrency k6 Load Engine',
    description:
      'Runs ramped multi-step k6 load tests clamped by VUs and duration guardrails, streaming p50/p95 latency and error rates directly into your report.',
    iconKey: 'load',
  },
  {
    title: 'AI-Assisted Document Export',
    description:
      'Generates structured security and performance reports grounded in verified findings, ready to download in Markdown (.md), PDF (.pdf), or Word (.docx).',
    iconKey: 'export',
  },
];

import { CopyToClipboard } from '@/components/copy-to-clipboard';

const ONE_LINE_INSTALL =
  'curl -fsSL https://raw.githubusercontent.com/khidir05/aisec/main/install.sh | bash';
const DIST_COMPOSE_CMD = 'docker compose -f docker-compose.dist.yml up -d';

export default function BenefitsGrid() {
  return (
    <section id="benefits" className="bg-gray-900 py-14 md:py-28">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="max-w-xl mx-auto mb-3 font-bold text-center text-white dark:text-white/90 text-3xl md:text-title-lg">
            Built for Full Control &amp; Self-Hosted Security
          </h2>
          <p className="max-w-2xl mx-auto text-base font-normal leading-6 text-white/60">
            Keep sensitive traffic, test credentials, and scan telemetry inside
            your own Docker network—with DevTools-grade inspection and zero SaaS
            lock-in.
          </p>
        </div>
        <div className="max-w-[1008px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Card 1: DevTools Inspector */}
            <div className="lg:col-span-6">
              <div className="relative flex flex-col justify-between bg-primary-500 rounded-[20px] p-8 md:p-11 h-full overflow-hidden">
                <div className="max-w-md mb-10">
                  <h3 className="font-bold text-white text-2xl md:text-3xl mb-4">
                    Inspect Errors &amp; Traffic Like Browser DevTools
                  </h3>
                  <p className="text-base text-white/80 leading-relaxed">
                    Filter findings by severity or engine, replay requests in the
                    built-in Repeater, decode Base64/Hex/URL payloads, and diff
                    responses side-by-side.
                  </p>
                </div>

                <div className="relative">
                  {/* Floating Sub-tab Pills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="floating-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      <span className="size-1.5 rounded-full bg-white" />
                      Repeater
                    </span>
                    <span className="floating-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      <span className="size-1.5 rounded-full bg-amber-300" />
                      Decoder
                    </span>
                    <span className="floating-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      <span className="size-1.5 rounded-full bg-emerald-300" />
                      Comparer
                    </span>
                  </div>

                  {/* Mini DevTools Card */}
                  <div className="rounded-2xl bg-gray-950/90 border border-white/15 p-4 font-mono text-xs text-gray-200 space-y-2.5 shadow-xl">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 border-b border-white/10 pb-2">
                      <span>Network · Repeater</span>
                      <span className="text-emerald-400">200 OK · 19ms</span>
                    </div>
                    <div className="text-[11px] text-rose-300">
                      GET /rest/products/search?q=apple%27%20OR%201=1--
                    </div>
                    <div className="rounded-lg bg-black/50 p-2.5 text-[11px] text-gray-300 leading-5">
                      <div>Content-Type: application/json</div>
                      <div className="text-amber-300">
                        Matched SQL error signature (SQLite/Sequelize)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: ScopeGuard & Secret Governance */}
            <div className="lg:col-span-6">
              <div className="benefits-bg rounded-[20px] p-8 md:p-11 h-full flex flex-col justify-between overflow-hidden">
                <div className="rounded-2xl bg-gray-950/90 border border-white/20 p-5 font-mono text-xs text-gray-200 space-y-3 mb-8 shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-emerald-400 font-semibold">
                      ScopeGuard · Enforced
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px]">
                      AES-256-GCM
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Allowed Scope</span>
                      <span className="text-white">*.internal.local</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Crucial Key</span>
                      <span className="text-amber-300">Ephemeral (Redis TTL)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Log Redactor</span>
                      <span className="text-rose-300">***REDACTED***</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-white text-2xl md:text-3xl mb-4">
                    Strict Scope Guard &amp; Secret Redaction
                  </h3>
                  <p className="text-base text-white/85 leading-relaxed">
                    Every crawler, proxy capture, and SQL probe stays bounded to
                    your confirmed target scope while LogRedactor masks tokens,
                    cookies, and passwords across every log stream.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: One-Command Self-Hosted Deployment */}
            <div id="install" className="lg:col-span-12 scroll-mt-24">
              <div className="lg:px-12 p-8 bg-gradient-to-br from-[#2C0B14] via-[#1C0D18] to-[#131826] border border-red-500/20 lg:p-12 relative rounded-[20px] h-full grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/15 px-3 py-1 font-mono text-[11px] font-medium text-red-200 mb-4">
                    Pre-Built GHCR Images · Zero Source Build
                  </div>
                  <h3 className="font-bold text-white text-2xl md:text-3xl mb-4">
                    Deploy the Full Stack in Minutes
                  </h3>
                  <p className="text-base text-white/75 mb-6 leading-relaxed">
                    Spin up Next.js UI, FastAPI + Taskiq worker, Rust
                    HTTP/CONNECT proxy, Rust runners (k6 &amp; sqlmap), OWASP
                    ZAP, PostgreSQL, and Redis on collision-free ports.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                    {[
                      { port: '17400', name: 'Web UI' },
                      { port: '17410', name: 'API + WS' },
                      { port: '17488', name: 'Live Proxy' },
                      { port: '17430', name: 'Test Target' },
                    ].map((svc) => (
                      <div
                        key={svc.port}
                        className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                      >
                        <div className="text-red-300 font-bold">:{svc.port}</div>
                        <div className="text-[11px] text-white/60">{svc.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 relative z-10 space-y-4">
                  <div className="rounded-2xl border border-white/15 bg-black/50 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] text-white/60">
                        Option 1 · One-Line Install
                      </span>
                      <CopyToClipboard text={ONE_LINE_INSTALL} />
                    </div>
                    <code className="block font-mono text-xs text-red-200 break-all leading-6">
                      {ONE_LINE_INSTALL}
                    </code>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-black/50 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] text-white/60">
                        Option 2 · Pre-Built Docker Compose
                      </span>
                      <CopyToClipboard text={DIST_COMPOSE_CMD} />
                    </div>
                    <code className="block font-mono text-xs text-emerald-200 break-all leading-6">
                      {DIST_COMPOSE_CMD}
                    </code>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="https://github.com/khidir05/aisec"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium inline-flex items-center justify-center text-sm text-white rounded-full bg-primary-500 hover:bg-primary-600 transition py-3 px-6"
                    >
                      View on GitHub
                    </a>
                    <span className="text-xs text-white/50 font-mono">
                      ghcr.io/khidir05/aisec-*
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

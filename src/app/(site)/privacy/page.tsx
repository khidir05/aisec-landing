import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Security & Privacy',
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="max-w-[800px] mx-auto">
          <p className="text-gray-500 dark:text-gray-400 font-medium mb-2">
            Self-Hosted Architecture
          </p>
          <h1 className="mb-10 text-4xl font-semibold text-gray-800 dark:text-white/90">
            Security &amp; Privacy Model
          </h1>

          <div className="space-y-8 text-gray-500 dark:text-gray-400 leading-7">
            <div>
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                1. Local-First Data Ownership
              </h2>
              <p>
                aisec is designed to run entirely inside your own Docker
                infrastructure. Scan jobs, discovered endpoints, network
                captures, findings, and exported documents are stored in your
                own PostgreSQL, Redis, and local export volumes—never sent to a
                central SaaS server.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                2. Crucial Key Governance &amp; Redaction
              </h2>
              <p>
                Authentication secrets provided during{' '}
                <code className="font-mono text-sm text-primary-500">
                  WAITING_CRUCIAL_KEY
                </code>{' '}
                are encrypted using AES-256-GCM. Ephemeral keys are stored in
                Redis with a TTL and automatically wiped upon scan completion.
                LogRedactor scrubs Bearer tokens, cookies, and passwords before
                logs are persisted or streamed over WebSockets.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                3. Authorized Scope Enforcement
              </h2>
              <p>
                All discovery and probing modules validate target URLs against
                ScopeGuard and require explicit authorization confirmation
                before running tests. Private/loopback targets and runner
                intensity limits are controlled via environment configuration.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                4. Configurable AI Endpoint
              </h2>
              <p>
                When generating audit documents, aisec sends findings context
                only to the AI endpoint configured in your instance settings,
                supporting self-hosted models (such as Ollama) as well as custom
                OpenAI-compatible providers.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="text-primary-500 font-semibold hover:underline"
              >
                Questions? Contact the maintainers &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { MinusIcon, PlusIcon } from "@/icons/icons";
import { useState } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [activeItem, setActiveItem] = useState<number | null>(1);

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "How does aisec handle authentication walls during a scan?",
      answer:
        "During Phase 1 discovery, LogicRouter automatically detects HTTP 401/403 responses, auth redirects, or password forms and transitions the scan into WAITING_CRUCIAL_KEY. You can supply Bearer tokens, cookies, custom headers, or login credentials in Ephemeral mode (stored in Redis with a TTL and wiped after the scan) or Persistent mode (encrypted with AES-256-GCM).",
    },
    {
      id: 2,
      question: "Is aisec completely self-hosted? Where does my scan data go?",
      answer:
        "Yes. The entire stack—Next.js frontend, FastAPI + Taskiq backend, PostgreSQL, Redis, OWASP ZAP, Rust HTTP/CONNECT proxy, and Rust runners—runs inside your own Docker network. For AI-assisted document export, you configure your own AI endpoint URL and API key in Settings, including local models via Ollama.",
    },
    {
      id: 3,
      question: "Which security and load-testing engines are included?",
      answer:
        "aisec orchestrates headless Playwright browser crawling, a high-speed Rust HTTP crawler and fast injector, live HTTP/CONNECT proxy capture (port 17488), Burp XML / HAR traffic import, OWASP ZAP scanning, SQLMap probing, and k6 load testing—all normalized into one DevTools-style report.",
    },
    {
      id: 4,
      question: "How does aisec prevent out-of-scope scanning or runaway load tests?",
      answer:
        "Every scan requires explicit authorization confirmation and passes through ScopeGuard, which restricts crawling, proxy recording, and probing to your configured hosts, base URLs, or wildcards. Runner limits such as AISEC_MAX_K6_VUS, AISEC_MAX_K6_DURATION_SECONDS, AISEC_MAX_SQLMAP_RISK, and AISEC_MAX_SQLMAP_LEVEL are strictly clamped.",
    },
    {
      id: 5,
      question: "What ports does aisec use and what formats can it export?",
      answer:
        "aisec uses collision-free default ports: 17400 for the Web UI, 17410 for FastAPI + WebSockets, 17488 for the Live Traffic Proxy, and 17430 for the optional Juice Shop test target. Finished reports can be exported in Markdown (.md), PDF (.pdf via ReportLab), and Word (.docx) in English or Bahasa Indonesia.",
    },
  ];

  const toggleItem = (itemId: number) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  return (
    <section id="faq" className="py-14 md:py-28 dark:bg-[#171f2e] scroll-mt-20">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
            Frequently Asked Questions
          </h2>
          <p className="max-w-md mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Everything you need to know about self-hosting, scope guardrails,
            Crucial Key governance, and AI report exports.
          </p>
        </div>
        <div className="max-w-[680px] mx-auto">
          <div className="space-y-4">
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  item,
  isActive,
  onToggle,
}: {
  item: FAQItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="pb-5 border-b border-gray-200 dark:border-gray-800">
      <button
        type="button"
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isActive}
      >
        <span className="text-lg font-medium text-gray-800 dark:text-white/90">
          {item.question}
        </span>
        <span className="flex-shrink-0 ml-6">
          {isActive ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      {isActive && (
        <div className="mt-4">
          <p className="text-base leading-7 text-gray-500 dark:text-gray-400">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}

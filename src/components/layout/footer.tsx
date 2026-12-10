import { getCurrentYear } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { CopyToClipboard } from '@/components/copy-to-clipboard';

const INSTALL_CMD =
  'curl -fsSL https://raw.githubusercontent.com/khidir05/aisec/main/install.sh | bash';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900">
      <span className="absolute top-0 -translate-x-1/2 left-1/2 pointer-events-none">
        <svg
          width="1260"
          height="457"
          viewBox="0 0 1260 457"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_11105_867)">
            <circle cx="630" cy="-173.299" r="230" fill="#EF4444" />
          </g>
          <defs>
            <filter
              id="filter0_f_11105_867"
              x="0"
              y="-803.299"
              width="1260"
              height="1260"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="200"
                result="effect1_foregroundBlur_11105_867"
              />
            </filter>
          </defs>
        </svg>
      </span>
      <div className="relative z-10 py-16 xl:py-24">
        <div className="container px-5 mx-auto sm:px-7">
          <div className="grid gap-y-10 gap-x-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div>
                <Link href="/" className="inline-block mb-6">
                  <Image
                    src="/images/logo/8.png"
                    alt="aisec logo"
                    className="h-9 w-auto"
                    width={120}
                    height={36}
                  />
                </Link>
                <p className="block text-sm leading-6 text-gray-400 mb-8 max-w-sm">
                  Self-hosted automated application security and performance
                  testing platform with live proxy capture, SQL injection
                  probing, k6 load testing, and AI-assisted document export.
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/khidir05/aisec"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="aisec on GitHub"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition hover:border-primary-500/60 hover:text-white"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 17"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8.00009 1.25293C6.10091 1.25392 4.264 1.92657 2.81783 3.15061C1.37166 4.37465 0.410521 6.07027 0.106282 7.93426C-0.197957 9.79825 0.174536 11.7091 1.15717 13.325C2.13979 14.941 3.66848 16.1568 5.46987 16.7549C5.86729 16.8287 6.01698 16.5824 6.01698 16.3729C6.01698 16.1635 6.00903 15.5563 6.00638 14.8924C3.78085 15.3732 3.31057 13.9533 3.31057 13.9533C2.9476 13.0312 2.42301 12.7889 2.42301 12.7889C1.69706 12.2962 2.47733 12.3054 2.47733 12.3054C3.28143 12.3621 3.70402 13.1261 3.70402 13.1261C4.41672 14.3418 5.57585 13.9901 6.03155 13.7847C6.10309 13.2696 6.31107 12.9193 6.54025 12.7204C4.76247 12.5202 2.89461 11.8378 2.89461 8.78988C2.88359 7.9994 3.1786 7.23496 3.71859 6.65472C3.63646 6.4545 3.36224 5.64575 3.79675 4.54722C3.79675 4.54722 4.46839 4.33383 5.99712 5.36256C7.30836 5.00601 8.69183 5.00601 10.0031 5.36256C11.5305 4.33383 12.2008 4.54722 12.2008 4.54722C12.6366 5.64312 12.3624 6.45187 12.2803 6.65472C12.822 7.23506 13.1176 8.00083 13.1056 8.79251C13.1056 11.8471 11.2337 12.5202 9.45331 12.7164C9.73945 12.964 9.99512 13.4475 9.99512 14.1903C9.99512 15.2546 9.98585 16.1108 9.98585 16.3729C9.98585 16.585 10.1302 16.8326 10.5356 16.7549C12.3372 16.1567 13.866 14.9407 14.8487 13.3245C15.8313 11.7082 16.2036 9.79713 15.899 7.93296C15.5944 6.0688 14.6328 4.37317 13.1861 3.14933C11.7395 1.9255 9.90215 1.25329 8.00274 1.25293H8.00009Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span>github.com/khidir05/aisec</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="grid sm:grid-cols-3 gap-7">
                <div>
                  <span className="block mb-5 text-sm font-medium text-white/90">
                    Platform
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Overview
                    </Link>
                    <Link
                      href="/#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Core Features
                    </Link>
                    <Link
                      href="/#tools"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Security Tools
                    </Link>
                    <Link
                      href="/#benefits"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Architecture
                    </Link>
                    <Link
                      href="/#faq"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      FAQ
                    </Link>
                  </nav>
                </div>
                <div>
                  <span className="block mb-5 text-sm font-medium text-white/90">
                    Capabilities
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/#tools"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Live Traffic Proxy
                    </Link>
                    <Link
                      href="/#tools"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      SQL &amp; Web Probing
                    </Link>
                    <Link
                      href="/#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Crucial Key Vault
                    </Link>
                    <Link
                      href="/#tools"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      k6 Load Engine
                    </Link>
                    <Link
                      href="/#tools"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      AI Report Export
                    </Link>
                  </nav>
                </div>
                <div>
                  <span className="relative block mb-5 text-sm font-medium text-white/90">
                    Resources
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/#install"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Quick Install
                    </Link>
                    <a
                      href="https://github.com/khidir05/aisec"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Documentation
                    </a>
                    <Link
                      href="/contact"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Contact
                    </Link>
                    <Link
                      href="/privacy"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Security &amp; Privacy
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div>
                <span className="block mb-4 text-sm font-medium text-white/90">
                  Quick Self-Host
                </span>
                <p className="block mb-4 text-sm text-gray-400">
                  Start the full Docker stack with pre-built images on collision-free ports.
                </p>
                <div className="rounded-2xl border border-gray-800 bg-black/40 p-3.5">
                  <code className="block font-mono text-xs text-gray-300 break-all leading-5">
                    {INSTALL_CMD}
                  </code>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-gray-500">
                      UI :17400 · Proxy :17488
                    </span>
                    <CopyToClipboard text={INSTALL_CMD} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="container relative z-10 px-5 mx-auto sm:px-7">
          <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
            <p className="text-sm text-gray-500">
              &copy; {getCurrentYear()} aisec — Automated Inspection &amp; Security.
            </p>
            <p className="text-xs text-gray-500">
              Self-hosted Web + Docker Workbench
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import WorkbenchPreview from './workbench-preview';

export default function HeroSection() {
  return (
    <section className="pt-16 relative overflow-hidden dark:bg-[#171F2E]">
      <div className="max-w-[120rem] mx-auto relative">
        <div className="wrapper">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center pb-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-500/20 bg-primary-500/8 px-3.5 py-1.5 text-xs font-medium text-primary-600 dark:text-primary-300 mb-5">
                <span className="size-1.5 rounded-full bg-primary-500" />
                Self-Hosted Web + Docker Security Workbench
              </div>

              <h1 className="text-gray-700 mx-auto font-bold mb-4 text-4xl sm:text-[50px] dark:text-white/90 sm:leading-[64px] max-w-[740px]">
                Automated Inspection &amp; Security That Keeps Pace with Code.
              </h1>
              <p className="max-w-[580px] text-center mx-auto dark:text-gray-400 text-gray-500 text-base leading-7">
                Run logic-driven security and load workflows on your own
                infrastructure. Inspect errors like DevTools, keep crucial keys
                strictly governed, and export AI-assisted documentation tailored
                to your setup.
              </p>

              <div className="mt-9 flex sm:flex-row flex-col gap-3 relative z-30 items-center justify-center">
                <Link
                  href="/#install"
                  className="bg-primary-500 transition h-12 inline-flex items-center justify-center hover:bg-primary-600 px-7 py-3 rounded-full text-white text-sm font-medium"
                >
                  Get App
                </Link>
                <Link
                  href="/#tools"
                  className="border border-gray-200 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:border-primary-500/50 transition h-12 inline-flex items-center justify-center px-7 py-3 rounded-full text-gray-700 dark:text-white/90 text-sm font-medium"
                >
                  Explore Security Tools
                </Link>
              </div>
            </div>
          </div>
          <div className="max-w-[1000px] mx-auto relative">
            <div className="p-3 sm:p-[18px] relative z-30 rounded-[32px] border border-white/30 dark:border-white/10 bg-white/20 backdrop-blur-sm">
              <WorkbenchPreview />
            </div>
            <div className="absolute hidden lg:block z-10 -top-20 -translate-y-20 left-1/2 -translate-x-1/2 pointer-events-none">
              <svg
                width="1300"
                height="1001"
                viewBox="0 0 1300 1001"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.7" filter="url(#filter0_f_9279_7148)">
                  <circle cx="800" cy="500.03" r="300" fill="#EF4444" />
                </g>
                <g opacity="0.3" filter="url(#filter1_f_9279_7148)">
                  <circle cx="500" cy="500.03" r="300" fill="#FB7185" />
                </g>
                <defs>
                  <filter
                    id="filter0_f_9279_7148"
                    x="300"
                    y="0.029541"
                    width="1000"
                    height="1000"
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
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                  <filter
                    id="filter1_f_9279_7148"
                    x="0"
                    y="0.029541"
                    width="1000"
                    height="1000"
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
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Floating Module Pills */}
        <div className="max-[1100px]:hidden pointer-events-none">
          <div className="absolute top-14 left-16 floating-1 flex items-center gap-2 rounded-full border border-primary-500/20 bg-white/90 dark:bg-dark-primary/90 px-4 py-2.5 shadow-theme-sm backdrop-blur">
            <span className="size-2.5 rounded-full bg-primary-500" />
            <span className="text-xs font-semibold text-gray-700 dark:text-white/90">
              Live Proxy :17488
            </span>
          </div>

          <div className="absolute left-[130px] top-[298px] floating-2 max-[1240px]:left-[70px] flex items-center gap-2 rounded-full border border-orange-500/25 bg-white/90 dark:bg-dark-primary/90 px-4 py-2.5 shadow-theme-sm backdrop-blur">
            <span className="size-2.5 rounded-full bg-orange-500" />
            <span className="text-xs font-semibold text-gray-700 dark:text-white/90">
              SQL &amp; Rust Probe
            </span>
          </div>

          <div className="absolute right-16 top-[108px] floating-3 flex items-center gap-2 rounded-full border border-emerald-500/25 bg-white/90 dark:bg-dark-primary/90 px-4 py-2.5 shadow-theme-sm backdrop-blur">
            <span className="size-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-gray-700 dark:text-white/90">
              k6 Load Engine
            </span>
          </div>

          <div className="absolute top-[316px] right-[180px] floating-4 max-[1240px]:right-[70px] max-[1350px]:right-[130px] flex items-center gap-2 rounded-full border border-amber-500/25 bg-white/90 dark:bg-dark-primary/90 px-4 py-2.5 shadow-theme-sm backdrop-blur">
            <span className="size-2.5 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold text-gray-700 dark:text-white/90">
              AI Doc Export (.pdf)
            </span>
          </div>
        </div>
      </div>
      <div className="hero-glow-bg pointer-events-none w-full h-167.5 absolute z-10 bottom-0 opacity-20"></div>
      <div className="max-w-[1016px] relative z-30 mx-auto pt-10 pb-10"></div>
    </section>
  );
}

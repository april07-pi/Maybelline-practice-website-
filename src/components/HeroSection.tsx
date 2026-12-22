import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_CAMPAIGN_IMAGE } from '../data/catalog';

const STUDIO_METRICS = [
  { figure: '16-Hour', label: 'Transfer-Resistant Hold' },
  { figure: '40+', label: 'Inclusive Skin Tones' },
  { figure: '100%', label: 'Derm & Eye Tested' },
  { figure: 'Vegan', label: 'Micro-Flex Formulas' },
];

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1320px] px-5 pt-8 pb-10 sm:px-8 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between py-2 lg:col-span-5 lg:py-6">
            <div>
              <p className="text-xs font-medium tracking-wider text-zinc-500">
                New York <span aria-hidden="true">·</span> Est. 1915
              </p>

              <h1
                className="mt-5 font-display font-normal tracking-tight text-[#111113]"
                style={{
                  fontSize: 'clamp(2.5rem, 4.2vw, 3.85rem)',
                  lineHeight: 1.05,
                  textWrap: 'balance',
                }}
              >
                Color engineered for New York hours.
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-zinc-600 sm:text-base">
                High-pigment liquid mattes, hyaluronic lip serums, and breathable mineral bases
                tested across real skin tones and long city days.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#collection"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C8102E] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#A00B23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
              >
                Shop Flagship Edit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#shade-studio"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111113] underline decoration-zinc-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:decoration-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E]"
              >
                Open Shade Studio
              </a>
            </div>
          </div>

          {/* Dominant Campaign Media Anchor */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#EAE6E0] lg:h-full">
              {!heroImgFailed ? (
                <img
                  src={HERO_CAMPAIGN_IMAGE}
                  alt="Editorial portrait featuring Maybelline New York crimson velvet matte lip color and lifted lashes in Manhattan loft light"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE7] to-[#DFD9D0] p-8 text-center">
                  <span className="font-display text-3xl text-[#111113]">Maybelline New York</span>
                  <span className="mt-2 text-sm text-zinc-600">Manhattan Studio Campaign</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                <span>Featured Shade: Super Stay Matte Ink #20 Pioneer</span>
                <span className="hidden sm:inline">Lower Manhattan Loft</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-zinc-200 border-t border-zinc-200 pt-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-2 sm:py-0 ${idx > 0 ? 'sm:pl-6' : ''} ${idx < 3 ? 'sm:pr-6' : ''}`}
            >
              <div className="font-display text-2xl font-medium tracking-tight text-[#111113] tabular-nums">
                {metric.figure}
              </div>
              <div className="mt-1 text-xs text-zinc-500">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

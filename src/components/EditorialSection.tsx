import { useState } from 'react';
import { STUDIO_EDITORIAL_IMAGE } from '../data/catalog';

const FORMULATION_PILLARS = [
  {
    index: '01.',
    title: 'Micro-Flex Pigment Suspension',
    detail:
      'Elastic film-formers move naturally with lip and facial expression so saturated matte pigments hold up to 16 hours without cracking.',
  },
  {
    index: '02.',
    title: 'Hyaluronic & Mineral Hydration',
    detail:
      'Cross-linked hyaluronic acid in Lifter Gloss and oil-free botanical matrices in Cheek Heat maintain barrier comfort across indoor dry air.',
  },
  {
    index: '03.',
    title: 'Ophthalmologist & Derm Verified',
    detail:
      'Every eye and complexion batch undergoes allergy screening, contact-lens compatibility verification, and non-comedogenic pore testing.',
  },
];

export function EditorialSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="formulation" className="border-b border-zinc-200/80 bg-[#FAFAFA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Studio Image */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#EAE6E0] lg:h-full">
              {!imgFailed ? (
                <img
                  src={STUDIO_EDITORIAL_IMAGE}
                  alt="Overhead flatlay of Maybelline pigment swatches, amber glass serums, and artistry brushes on a stone workbench"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F2EF] to-[#E5E0D8] p-8 text-center">
                  <span className="font-display text-2xl text-[#111113]">
                    New York Formulation Lab
                  </span>
                  <span className="mt-2 text-xs text-zinc-500">Pigment &amp; Serum Craft</span>
                </div>
              )}
            </div>
          </div>

          {/* Formulation & Artistry Notes */}
          <div id="artistry" className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wider text-zinc-500">
                Formulation &amp; Artistry
              </p>
              <h2
                className="mt-2 font-display text-3xl font-normal tracking-tight text-[#111113] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Studio performance without the weight.
              </h2>

              <div className="mt-7 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {FORMULATION_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-4">
                    <h3 className="text-sm font-semibold text-[#111113]">
                      <span className="mr-2 font-mono text-xs text-zinc-400 tabular-nums">
                        {pillar.index}
                      </span>
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Makeup Artist Proof */}
            <blockquote className="mt-7 rounded-sm border border-zinc-200 bg-white p-5">
              <p className="text-sm leading-relaxed text-zinc-700">
                “Switching our runway prep kits to Super Stay Vinyl Ink and Fit Me Matte cut mid-show
                lip and T-zone touchups in half across twelve-hour New York Fashion Week call times.”
              </p>
              <footer className="mt-3 text-xs text-zinc-500">
                <strong className="font-semibold text-[#111113]">Camila Vance</strong>{' '}
                <span aria-hidden="true">·</span> Key Runway Artist, Mercer Street Studio
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

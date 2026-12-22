import { Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  getRecommendedTrio,
  type LookMood,
  type Product,
  type ProductShade,
  type SkinDepth,
  type Undertone,
} from '../data/catalog';

interface ShadeStudioSectionProps {
  onAddTrioToBag: (items: Array<{ product: Product; shade: ProductShade }>) => void;
  onSelectProduct: (product: Product, shade: ProductShade) => void;
}

const DEPTH_OPTIONS: Array<{ label: SkinDepth; swatch: string }> = [
  { label: 'Fair', swatch: '#F1D9C5' },
  { label: 'Light', swatch: '#DEC0A3' },
  { label: 'Medium', swatch: '#CEAA89' },
  { label: 'Tan', swatch: '#B98C64' },
  { label: 'Deep', swatch: '#754C35' },
];

const UNDERTONE_OPTIONS: Undertone[] = ['Cool', 'Neutral', 'Warm'];
const MOOD_OPTIONS: LookMood[] = ['Editorial Matte', 'Luminous Skin', 'Evening Vinyl'];

export function ShadeStudioSection({
  onAddTrioToBag,
  onSelectProduct,
}: ShadeStudioSectionProps) {
  const [depth, setDepth] = useState<SkinDepth>('Medium');
  const [undertone, setUndertone] = useState<Undertone>('Neutral');
  const [mood, setMood] = useState<LookMood>('Editorial Matte');
  const [trioAdded, setTrioAdded] = useState(false);

  const curated = useMemo(() => {
    const rec = getRecommendedTrio(undertone, depth, mood);

    const foundationProduct = PRODUCTS.find((p) => p.id === 'fit-me-matte-poreless')!;
    const foundationShade =
      foundationProduct.shades.find((s) => s.code === rec.foundationShadeCode) ??
      foundationProduct.shades[0];

    const lipProduct = PRODUCTS.find((p) => p.id === rec.lipProductId)!;
    const lipShade =
      lipProduct.shades.find((s) => s.code === rec.lipShadeCode) ?? lipProduct.shades[0];

    const cheekProduct = PRODUCTS.find((p) => p.id === 'cheek-heat-gel-cream')!;
    const cheekShade =
      cheekProduct.shades.find((s) => s.code === rec.cheekShadeCode) ?? cheekProduct.shades[0];

    const items = [
      { role: 'Base Complexion', product: foundationProduct, shade: foundationShade },
      { role: 'Lip Pigment', product: lipProduct, shade: lipShade },
      { role: 'Cheek Flush', product: cheekProduct, shade: cheekShade },
    ];

    const total = items.reduce((sum, entry) => sum + entry.product.price, 0);

    return { items, rationale: rec.rationale, total };
  }, [undertone, depth, mood]);

  const handleAddAll = () => {
    onAddTrioToBag(curated.items.map(({ product, shade }) => ({ product, shade })));
    setTrioAdded(true);
    window.setTimeout(() => setTrioAdded(false), 1500);
  };

  return (
    <section id="shade-studio" className="border-b border-zinc-200/80 bg-[#F4F2EF] py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Configuration Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-zinc-500">
              Interactive Shade Studio
            </p>
            <h2
              className="mt-2 font-display text-3xl font-normal tracking-tight text-[#111113] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Calibrate your three-piece pigment edit.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Select your skin depth, natural undertone, and finish preference to assemble a
              harmonized Fit Me base, Cheek Heat flush, and Lip shade pairing.
            </p>

            {/* Step 1: Skin Depth */}
            <div className="mt-8 border-t border-zinc-300/80 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#111113]">01. Skin Depth</span>
                <span className="text-zinc-500">{depth}</span>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {DEPTH_OPTIONS.map((opt) => {
                  const active = depth === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setDepth(opt.label)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] flex-col items-center justify-center rounded-md border px-2 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                        active
                          ? 'border-[#111113] bg-white font-semibold text-[#111113]'
                          : 'border-zinc-300/80 bg-white/60 text-zinc-600 hover:border-zinc-400'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="mt-1.5 whitespace-nowrap">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Undertone */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#111113]">02. Undertone</span>
                <span className="text-zinc-500">{undertone}</span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {UNDERTONE_OPTIONS.map((option) => {
                  const active = undertone === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setUndertone(option)}
                      aria-pressed={active}
                      className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                        active
                          ? 'border-[#111113] bg-[#111113] text-white'
                          : 'border-zinc-300/80 bg-white text-zinc-700 hover:border-zinc-500'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Finish Mood */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#111113]">03. Finish Architecture</span>
                <span className="text-zinc-500">{mood}</span>
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {MOOD_OPTIONS.map((option) => {
                  const active = mood === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMood(option)}
                      aria-pressed={active}
                      className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                        active
                          ? 'border-[#C8102E] bg-[#C8102E] text-white'
                          : 'border-zinc-300/80 bg-white text-zinc-700 hover:border-zinc-500'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Curated Trio Output */}
          <div className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
              <div>
                <p className="text-xs text-zinc-500">
                  Matched Profile <span aria-hidden="true">·</span> {depth} / {undertone} / {mood}
                </p>
                <h3 className="mt-1 font-display text-2xl font-normal text-[#111113]">
                  Curated Three-Piece Edit
                </h3>
              </div>

              {/* Layered Harmony Swatch Bar */}
              <div className="flex items-center" aria-label="Matched shade palette preview">
                {curated.items.map((item, idx) => (
                  <span
                    key={item.product.id}
                    className={`h-9 w-9 rounded-full border-2 border-white shadow-xs ${
                      idx > 0 ? '-ml-2.5' : ''
                    }`}
                    style={{ backgroundColor: item.shade.hex }}
                    title={`${item.product.name} — #${item.shade.code} ${item.shade.name}`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600">{curated.rationale}</p>

            {/* Recommended Items List */}
            <div className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {curated.items.map(({ role, product, shade }) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="h-11 w-11 shrink-0 rounded-full border border-black/10"
                      style={{ backgroundColor: shade.hex }}
                    />
                    <div>
                      <p className="text-xs text-zinc-500">
                        {role} <span aria-hidden="true">·</span> {product.finish}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product, shade)}
                        className="mt-0.5 text-left text-sm font-semibold text-[#111113] transition-colors hover:text-[#C8102E]"
                      >
                        {product.name}
                      </button>
                      <p className="text-xs text-zinc-600">
                        <span className="font-mono text-zinc-400 tabular-nums">#{shade.code}</span>{' '}
                        {shade.name} ({shade.undertone})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono text-sm font-medium text-[#111113] tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, shade)}
                      className="min-h-[36px] rounded border border-zinc-200 px-3 py-1.5 text-xs font-medium text-[#111113] whitespace-nowrap transition-colors hover:border-[#111113]"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bundle Action Footer */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-zinc-500">Complete Trio Subtotal</p>
                <p className="font-mono text-xl font-semibold text-[#111113] tabular-nums">
                  ${curated.total.toFixed(2)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddAll}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                  trioAdded ? 'bg-[#18181B]' : 'bg-[#C8102E] hover:bg-[#A00B23]'
                }`}
              >
                {trioAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added 3 Shades to Bag
                  </>
                ) : (
                  'Add Curated Trio to Bag'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

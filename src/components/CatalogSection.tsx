import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductFinish,
  type ProductShade,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  onAddToBag: (product: Product, shade: ProductShade, quantity?: number) => void;
  onSelectProduct: (product: Product, shade: ProductShade) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = ['All', 'Lips', 'Eyes', 'Face'];
const FINISHES: Array<'All' | ProductFinish> = ['All', 'Matte', 'Dewy', 'Satin'];

export function CatalogSection({ onAddToBag, onSelectProduct }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedFinish, setSelectedFinish] = useState<'All' | ProductFinish>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShades, setSelectedShades] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const product of PRODUCTS) {
      initial[product.id] = product.shades[0].code;
    }
    return initial;
  });
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
      const finishMatch = selectedFinish === 'All' || product.finish === selectedFinish;
      const searchMatch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shades.some(
          (shade) =>
            shade.name.toLowerCase().includes(query) ||
            shade.code.toLowerCase().includes(query)
        );
      return categoryMatch && finishMatch && searchMatch;
    });
  }, [selectedCategory, selectedFinish, searchQuery]);

  const handleQuickAdd = (product: Product, shade: ProductShade) => {
    onAddToBag(product, shade, 1);
    setAddedFeedbackId(product.id);
    window.setTimeout(() => {
      setAddedFeedbackId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="collection" className="border-b border-zinc-200/80 bg-[#FAFAFA] py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-zinc-500">
              Flagship Collection
            </p>
            <h2
              className="mt-2 font-display text-3xl font-normal tracking-tight text-[#111113] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Signature New York Formulations
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Select a shade directly on any formulation to preview pigment tone or open full
            ingredient and wear-test specifications.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter by product category"
              className="inline-flex items-center rounded-md bg-[#F0EDE8] p-1"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                      active
                        ? 'bg-white text-[#111113] shadow-xs'
                        : 'text-zinc-600 hover:text-[#111113]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Finish Filter */}
            <div
              role="group"
              aria-label="Filter by finish"
              className="inline-flex items-center rounded-md border border-zinc-200 bg-white p-1"
            >
              {FINISHES.map((finish) => {
                const active = selectedFinish === finish;
                return (
                  <button
                    key={finish}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedFinish(finish)}
                    className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                      active
                        ? 'bg-[#111113] text-white'
                        : 'text-zinc-600 hover:text-[#111113]'
                    }`}
                  >
                    {finish === 'All' ? 'All Finishes' : finish}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product or shade..."
              aria-label="Search products or shades"
              className="h-11 w-full rounded-md border border-zinc-200 bg-white pr-9 pl-9 text-sm text-[#111113] placeholder:text-zinc-400 focus:border-[#111113] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-zinc-400 hover:text-[#111113]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-md border border-zinc-200 bg-white px-6 py-14 text-center">
            <p className="font-display text-xl text-[#111113]">No matching formulations found</p>
            <p className="mt-2 text-sm text-zinc-500">
              Adjust your category, finish filter, or shade search term.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedFinish('All');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-md border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold text-[#111113] hover:border-[#111113]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const activeShadeCode = selectedShades[product.id] ?? product.shades[0].code;
              const activeShade =
                product.shades.find((s) => s.code === activeShadeCode) ?? product.shades[0];
              const isJustAdded = addedFeedbackId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-sm border border-zinc-200/80 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {/* Product Image / Studio Visual */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, activeShade)}
                      aria-label={`View details for ${product.name}`}
                      className="block w-full overflow-hidden rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                    >
                      <ProductVisual
                        product={product}
                        selectedShade={activeShade}
                        className="aspect-[4/3] w-full"
                      />
                    </button>

                    {/* Clean Unboxed Metadata */}
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span>
                        {product.category} <span aria-hidden="true">·</span> {product.finish} Finish
                      </span>
                      <span>{product.wearHours}</span>
                    </div>

                    {/* Title & Price */}
                    <div className="mt-1.5 flex items-baseline justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product, activeShade)}
                        className="text-left text-base font-semibold text-[#111113] transition-colors hover:text-[#C8102E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                      >
                        {product.name}
                      </button>
                      <span className="font-mono text-[15px] font-medium text-[#111113] tabular-nums shrink-0">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-0.5 text-xs text-zinc-500">{product.subtitle}</p>

                    {/* Shade Swatches */}
                    <div className="mt-4 border-t border-zinc-100 pt-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-zinc-700">
                          <span className="font-mono text-zinc-400 tabular-nums">
                            #{activeShade.code}
                          </span>{' '}
                          {activeShade.name}
                        </span>
                        <span className="text-zinc-400">{activeShade.undertone}</span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {product.shades.map((shade) => {
                          const isSelected = shade.code === activeShade.code;
                          return (
                            <button
                              key={shade.code}
                              type="button"
                              onClick={() =>
                                setSelectedShades((prev) => ({
                                  ...prev,
                                  [product.id]: shade.code,
                                }))
                              }
                              aria-label={`Select shade ${shade.code} ${shade.name}`}
                              aria-pressed={isSelected}
                              title={`#${shade.code} ${shade.name}`}
                              className={`relative h-7 w-7 rounded-full transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                                isSelected
                                  ? 'scale-110 ring-2 ring-[#111113] ring-offset-2'
                                  : 'hover:scale-105 ring-1 ring-black/10'
                              }`}
                              style={{ backgroundColor: shade.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product, activeShade)}
                      className={`inline-flex min-h-[40px] flex-1 items-center justify-center rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                        isJustAdded
                          ? 'bg-[#18181B] text-white'
                          : 'bg-[#C8102E] text-white hover:bg-[#A00B23]'
                      }`}
                    >
                      {isJustAdded ? 'Added to Bag' : 'Add to Bag'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, activeShade)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-[#111113] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#111113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product, ProductShade } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  initialShade: ProductShade | null;
  onClose: () => void;
  onAddToBag: (product: Product, shade: ProductShade, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  initialShade,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedShade, setSelectedShade] = useState<ProductShade | null>(initialShade);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedShade(initialShade ?? product.shades[0]);
      setQuantity(1);
    }
  }, [product, initialShade]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product || !selectedShade) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-zinc-200 bg-[#FAFAFA] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-[#111113] transition-colors hover:border-[#111113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="border-b border-zinc-200 bg-[#F4F2EF] p-6 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-8">
            <ProductVisual
              product={product}
              selectedShade={selectedShade}
              className="aspect-[4/3] w-full rounded-sm"
            />
            <div className="mt-5 flex items-center justify-between border-t border-zinc-200/80 pt-4 text-xs text-zinc-600">
              <span>Selected Pigment Preview</span>
              <div className="flex items-center gap-2 font-medium text-[#111113]">
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: selectedShade.hex }}
                />
                <span>
                  #{selectedShade.code} {selectedShade.name}
                </span>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-8">
            <div>
              <p className="text-xs text-zinc-500">
                {product.category} <span aria-hidden="true">·</span> {product.finish} Finish{' '}
                <span aria-hidden="true">·</span> {product.wearHours}
              </p>

              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h2
                  id="pdp-modal-title"
                  className="font-display text-2xl font-normal tracking-tight text-[#111113] sm:text-3xl"
                >
                  {product.name}
                </h2>
                <span className="font-mono text-lg font-medium text-[#111113] tabular-nums shrink-0">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <p className="mt-1 text-sm text-zinc-500">{product.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">{product.description}</p>

              {/* Variant Selector */}
              <div className="mt-6 border-t border-zinc-200 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#111113]">
                    Shade: #{selectedShade.code} {selectedShade.name}
                  </span>
                  <span className="text-zinc-500">{selectedShade.undertone} Undertone</span>
                </div>

                <div className="mt-3 grid grid-cols-5 gap-2.5">
                  {product.shades.map((shade) => {
                    const active = shade.code === selectedShade.code;
                    return (
                      <button
                        key={shade.code}
                        type="button"
                        onClick={() => setSelectedShade(shade)}
                        aria-pressed={active}
                        className={`flex min-h-[44px] flex-col items-center justify-center rounded border p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                          active
                            ? 'border-[#111113] bg-white'
                            : 'border-zinc-200 bg-transparent hover:border-zinc-400'
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-black/15"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <span className="mt-1 font-mono text-[10px] text-zinc-600 tabular-nums">
                          {shade.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specifications */}
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-zinc-200 pt-5 text-xs">
                <div>
                  <dt className="text-zinc-500">Key Formulation</dt>
                  <dd className="mt-1 font-medium text-[#111113]">{product.keyIngredient}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Net Volume</dt>
                  <dd className="mt-1 font-mono font-medium text-[#111113] tabular-nums">
                    {product.size}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Purchase Controls */}
            <div className="mt-8 flex items-center gap-3 border-t border-zinc-200 pt-5">
              <div className="inline-flex h-11 items-center rounded-md border border-zinc-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-zinc-600 hover:text-[#111113]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-medium text-[#111113] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-zinc-600 hover:text-[#111113]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedShade, quantity);
                  onClose();
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#C8102E] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A00B23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
              >
                Add to Bag —{' '}
                <span className="ml-1 font-mono tabular-nums">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

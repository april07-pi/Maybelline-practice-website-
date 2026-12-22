import { useState } from 'react';
import type { Product, ProductShade } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  selectedShade: ProductShade;
  className?: string;
}

export function ProductVisual({ product, selectedShade, className = '' }: ProductVisualProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (product.studioIllustration === 'vinyl-ink') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F4F2EF] ${className}`}
        aria-label={`${product.name} in shade ${selectedShade.name}`}
      >
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#E8E4DE] to-transparent" />
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 h-[82%] w-[82%] drop-shadow-[0_14px_20px_rgba(17,17,19,0.12)] transition-transform duration-300 group-hover:scale-[1.03]"
          role="img"
          aria-label={`${product.name} studio render in ${selectedShade.name}`}
        >
          {/* Travertine pedestal */}
          <rect x="64" y="192" width="192" height="20" rx="2" fill="#E6E1DA" />
          <rect x="64" y="192" width="192" height="3" fill="#F5F2ED" />
          {/* Vinyl Ink Lacquer Tube */}
          <g transform="translate(115, 28)">
            {/* Glossy white architectural cap */}
            <rect x="14" y="0" width="62" height="58" rx="4" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="1" />
            <rect x="20" y="6" width="10" height="46" rx="2" fill="#FFFFFF" opacity="0.85" />
            {/* Metallic collar */}
            <rect x="14" y="58" width="62" height="6" fill="#18181B" />
            {/* Lacquer Pigment Body */}
            <rect
              x="14"
              y="64"
              width="62"
              height="100"
              rx="5"
              fill={selectedShade.hex}
              className="transition-colors duration-200"
            />
            {/* Vinyl specular highlight */}
            <rect x="22" y="72" width="9" height="84" rx="4" fill="#FFFFFF" opacity="0.28" />
            <rect x="65" y="74" width="3" height="80" rx="1.5" fill="#000000" opacity="0.16" />
            {/* Embossed minimal monogram */}
            <text
              x="45"
              y="120"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.9"
              fontSize="8.5"
              fontFamily="Bodoni Moda, Georgia, serif"
              letterSpacing="2.2"
            >
              VINYL
            </text>
          </g>
          {/* Pigment Swatch Smear beside tube */}
          <path
            d="M214 166 C224 156, 246 158, 250 171 C253 182, 236 189, 218 186 C206 184, 206 173, 214 166 Z"
            fill={selectedShade.hex}
            className="transition-colors duration-200"
          />
          <ellipse cx="229" cy="167" rx="8" ry="2.2" fill="#FFFFFF" opacity="0.35" transform="rotate(-12 229 167)" />
        </svg>
      </div>
    );
  }

  if (product.studioIllustration === 'cheek-heat') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F4F2EF] ${className}`}
        aria-label={`${product.name} in shade ${selectedShade.name}`}
      >
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#E8E4DE] to-transparent" />
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 h-[82%] w-[82%] drop-shadow-[0_14px_20px_rgba(17,17,19,0.10)] transition-transform duration-300 group-hover:scale-[1.03]"
          role="img"
          aria-label={`${product.name} studio render in ${selectedShade.name}`}
        >
          {/* Honed alabaster slab */}
          <rect x="56" y="190" width="208" height="22" rx="2" fill="#EAE6E0" />
          <rect x="56" y="190" width="208" height="3" fill="#F8F6F2" />
          {/* Sleek Gel-Cream Squeeze Tube */}
          <g transform="translate(96, 36)">
            <path
              d="M12 6 L116 6 L108 118 C107 124, 102 128, 96 128 L32 128 C26 128, 21 124, 20 118 Z"
              fill={selectedShade.hex}
              className="transition-colors duration-200"
            />
            {/* Top crimp edge */}
            <rect x="12" y="2" width="104" height="8" rx="1" fill="#18181B" fillOpacity="0.16" />
            {/* Soft satin tube highlight */}
            <path
              d="M24 14 L40 14 L42 122 L30 122 Z"
              fill="#FFFFFF"
              opacity="0.22"
            />
            {/* Minimalist label block */}
            <rect x="34" y="42" width="60" height="44" rx="2" fill="#FAFAFA" fillOpacity="0.92" />
            <text
              x="64"
              y="62"
              textAnchor="middle"
              fill="#111113"
              fontSize="7.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="1.6"
            >
              CHEEK HEAT
            </text>
            <text
              x="64"
              y="74"
              textAnchor="middle"
              fill="#52525B"
              fontSize="6.5"
              fontFamily="JetBrains Mono, monospace"
            >
              #{selectedShade.code}
            </text>
            {/* Precision Cap */}
            <rect x="46" y="128" width="36" height="26" rx="2" fill="#18181B" />
          </g>
          {/* Dewy gel drop beside tube */}
          <circle
            cx="232"
            cy="178"
            r="14"
            fill={selectedShade.hex}
            fillOpacity="0.88"
            className="transition-colors duration-200"
          />
          <circle cx="227" cy="173" r="3.5" fill="#FFFFFF" opacity="0.45" />
        </svg>
      </div>
    );
  }

  if (!product.imageUrl || imageFailed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F2EF] to-[#E9E5DF] p-6 text-center ${className}`}
      >
        <div
          className="mb-3 h-12 w-12 rounded-full border border-black/10 shadow-inner"
          style={{ backgroundColor: selectedShade.hex }}
        />
        <span className="font-display text-lg font-medium text-[#111113]">{product.name}</span>
        <span className="mt-1 text-xs text-zinc-500">
          #{selectedShade.code} · {selectedShade.name}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4F2EF] ${className}`}>
      <img
        src={product.imageUrl}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CartDrawer, type BagItem } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { EditorialSection } from './components/EditorialSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShadeStudioSection } from './components/ShadeStudioSection';
import type { Product, ProductShade } from './data/catalog';

const BAG_STORAGE_KEY = 'maybelline_ny_bag_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });
  const [bagOpen, setBagOpen] = useState(false);
  const [activePdp, setActivePdp] = useState<{
    product: Product;
    shade: ProductShade;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [bagItems]);

  const upsertItems = (entries: Array<{ product: Product; shade: ProductShade; quantity: number }>) => {
    setBagItems((prev) => {
      const next = [...prev];
      for (const { product, shade, quantity } of entries) {
        const key = `${product.id}__${shade.code}`;
        const existingIndex = next.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(20, next[existingIndex].quantity + quantity),
          };
        } else {
          next.push({ key, product, shade, quantity });
        }
      }
      return next;
    });
  };

  const handleAddToBag = (product: Product, shade: ProductShade, quantity = 1) => {
    upsertItems([{ product, shade, quantity }]);
  };

  const handleAddTrioToBag = (trio: Array<{ product: Product; shade: ProductShade }>) => {
    upsertItems(trio.map((entry) => ({ ...entry, quantity: 1 })));
    setBagOpen(true);
  };

  const handleUpdateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item))
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113]">
      <Header bagCount={totalBagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <HeroSection />
        <CatalogSection
          onAddToBag={handleAddToBag}
          onSelectProduct={(product, shade) => setActivePdp({ product, shade })}
        />
        <ShadeStudioSection
          onAddTrioToBag={handleAddTrioToBag}
          onSelectProduct={(product, shade) => setActivePdp({ product, shade })}
        />
        <EditorialSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activePdp?.product ?? null}
        initialShade={activePdp?.shade ?? null}
        onClose={() => setActivePdp(null)}
        onAddToBag={(product, shade, quantity) => {
          handleAddToBag(product, shade, quantity);
          setBagOpen(true);
        }}
      />

      <CartDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import productsData from "../components/Products";
import DiscoverSection from "../components/DiscoverSection";
import gridStyles from "../styles/ProductGrid.module.css";
import Header from "../components/Header";
<meta name="viewport" content="width=device-width, initial-scale=1" />
// Make interactive components client-only to avoid hydration issues
const FilterSidebar = dynamic(() => import("../components/FilterSidebar"), { ssr: false });
const SortBar       = dynamic(() => import("../components/SortBar"),       { ssr: false });
const ProductCard   = dynamic(() => import("../components/ProductCard"),   { ssr: false });
const Footer        = dynamic(() => import("../components/Footer"),        { ssr: false });

export default function HomePage() {
  return (
    <>
      <Header />
      <DiscoverSection />

      <main className="mainContent">
        <div className="topRow">
          <FilterSidebar />
          <div className="rightPanel">
            <SortBar />
            {/* optional extra guard */}
            <div className={gridStyles.productGrid} suppressHydrationWarning>
              {productsData.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

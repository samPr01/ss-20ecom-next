'use client';

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNavigation from "@/components/BottomNavigation";
import CategoryPage from "@/components/CategoryPage";

export default function WomenEthnicPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Header />

      <main className="mt-6 md:mt-8">
        <CategoryPage 
          category="Women Ethnic"
          title="Women Ethnic Wear"
          description="Discover beautiful ethnic wear for women including sarees, lehengas, and traditional dresses."
        />
      </main>

      {/* Footer - Desktop Only */}
      <div className="hidden md:block">
        <Footer />
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <BottomNavigation />
    </div>
  );
}

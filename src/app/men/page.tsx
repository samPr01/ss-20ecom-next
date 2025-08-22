'use client';

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNavigation from "@/components/BottomNavigation";
import CategoryPage from "@/components/CategoryPage";

export default function MenPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Header />

      <main className="mt-6 md:mt-8">
        <CategoryPage 
          category="Men"
          title="Men's Fashion"
          description="Explore trendy men's clothing including shirts, pants, and accessories."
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

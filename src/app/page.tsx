'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  SlidersHorizontal,
  ArrowUpDown,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNavigation from "@/components/BottomNavigation";
import ProductGrid from "@/components/ProductGrid";

// Mobile categories (circular) - matching all desktop categories
const mobileCategories = [
  {
    id: 1,
    name: "Women Ethnic",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&h=100&fit=crop",
    url: "/women-ethnic",
  },
  {
    id: 2,
    name: "Women Western",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop",
    url: "/women-western",
  },
  {
    id: 3,
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    url: "/men",
  },
  {
    id: 4,
    name: "Kids",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop",
    url: "/kids",
  },
  {
    id: 5,
    name: "Home & Kitchen",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop",
    url: "/home-kitchen",
  },
  {
    id: 6,
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop",
    url: "/beauty-health",
  },
  {
    id: 7,
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop",
    url: "/electronics",
  },
  {
    id: 8,
    name: "Jewellery",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&h=100&fit=crop",
    url: "/jewellery",
  },
  {
    id: 9,
    name: "Bags & Footwear",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop",
    url: "/bags",
  },
  {
    id: 10,
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    url: "/sports",
  },
];

// Desktop category tiles (horizontal layout like Meesho) - matching all category pages
const desktopCategories = [
  {
    id: 1,
    name: "Women Ethnic",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=150&h=150&fit=crop",
    url: "/women-ethnic",
  },
  {
    id: 2,
    name: "Women Western",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&h=150&fit=crop",
    url: "/women-western",
  },
  {
    id: 3,
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    url: "/men",
  },
  {
    id: 4,
    name: "Kids",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop",
    url: "/kids",
  },
  {
    id: 5,
    name: "Home & Kitchen",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop",
    url: "/home-kitchen",
  },
  {
    id: 6,
    name: "Beauty & Health",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop",
    url: "/beauty-health",
  },
  {
    id: 7,
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=150&h=150&fit=crop",
    url: "/electronics",
  },
  {
    id: 8,
    name: "Jewellery & Accessories",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=150&h=150&fit=crop",
    url: "/jewellery",
  },
  {
    id: 9,
    name: "Bags & Footwear",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&h=150&fit=crop",
    url: "/bags",
  },
  {
    id: 10,
    name: "Sports & Fitness",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop",
    url: "/sports",
  },
  {
    id: 11,
    name: "Car & Motorbike",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop",
    url: "/car-motorbike",
  },
  {
    id: 12,
    name: "Office",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&h=150&fit=crop",
    url: "/office",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Desktop Only */}
      <div className="hidden md:block">
        <Header />
      </div>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white">
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="relative px-4 py-16 md:py-24 md:max-w-7xl md:mx-auto md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Welcome to Our Store
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Discover amazing products at unbeatable prices
              </p>
              <Link href="/products">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section - Mobile */}
        <section className="bg-white py-6 md:hidden">
          <div className="px-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
            <div className="grid grid-cols-5 gap-4">
              {mobileCategories.map((category) => (
                <Link
                  key={category.id}
                  href={category.url}
                  className="flex flex-col items-center space-y-2"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs text-center text-gray-700">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section - Desktop */}
        <section className="hidden md:block bg-white py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Shop by Category
            </h2>
            <div className="grid grid-cols-6 gap-6">
              {desktopCategories.map((category) => (
                <Link
                  key={category.id}
                  href={category.url}
                  className="group flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 group-hover:shadow-md transition-shadow">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center group-hover:text-gray-900">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white py-16 md:py-24">
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-full md:w-1/2 mb-8 md:mb-0 md:pr-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Featured Collection
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Discover our handpicked selection of trending products
                </p>
                <Link href="/products">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                    Explore Collection
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
              <div className="w-1/2 flex justify-end p-12">
                <div className="space-y-4">
                  <div className="bg-white bg-opacity-90 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&h=100&fit=crop"
                          alt="Lehengas"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-semibold text-gray-800">
                        Lehengas
                      </span>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-90 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                          alt="Menwear"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-semibold text-gray-800">
                        Menwear
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products For You Section - Mobile First */}
        <section className="bg-white mt-6 md:mt-8">
          <div className="px-4 py-4 md:max-w-7xl md:mx-auto md:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Products For You
            </h2>

            {/* Filter/Sort Bar - Mobile */}
            <div className="flex items-center justify-between mb-4 md:hidden">
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md">
                <ArrowUpDown className="w-4 h-4" />
                <span className="text-sm">Sort</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md">
                <span className="text-sm">Category</span>
                <span className="text-gray-400">⌄</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md">
                <span className="text-sm">Gender</span>
                <span className="text-gray-400">⌄</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-sm">Filters</span>
              </button>
            </div>

            {/* Desktop Filter Bar */}
            <div className="hidden md:flex flex-col md:flex-row justify-between items-center mb-8">
              <div>
                <p className="text-lg text-gray-600">
                  Popular picks loved by our customers
                </p>
              </div>
              <Link href="/products">
                <Button variant="outline" className="mt-4 md:mt-0">
                  View All Products
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Product Grid */}
            <ProductGrid 
              title="Products For You" 
              showPagination={false} 
              productsPerPage={20}
            />
          </div>
        </section>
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

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "./data/products";

const heroImages = [
  "/images/hero-1.png",
  "/images/hero-2.png",
  "/images/hero-3 (2).png",
  "/images/hero-4.png",
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(
        (current) => (current + 1) % heroImages.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchText = searchQuery.toLowerCase();

    return (
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText) ||
      (product.apparel ?? []).some((item) =>
        item.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <main className="min-h-screen bg-black text-white">

      {/* ==================== NAVIGATION ==================== */}

      <header className="absolute left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">

        <Link href="/">
          <Image
            src="/images/logo-website(laptop).png"
            alt="LightLeak"
            width={180}
            height={60}
            className="h-10 w-auto md:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-widest md:flex">

          <a
            href="#shop"
            className="transition hover:opacity-60"
          >
            Shop
          </a>

          <a
            href="#collections"
            className="transition hover:opacity-60"
          >
            Collections
          </a>

          <a
            href="#about"
            className="transition hover:opacity-60"
          >
            About
          </a>

          <button
            onClick={() => setSearchOpen(true)}
            className="transition hover:opacity-60"
            aria-label="Search LightLeak"
          >
            🔍
          </button>

        </nav>

        <button
          className="text-xl transition hover:opacity-60"
          aria-label="Shopping cart"
        >
          🛒
        </button>

      </header>


      {/* ==================== SEARCH PANEL ==================== */}

      {searchOpen && (
        <div className="fixed inset-x-0 top-0 z-[100] border-b border-white/10 bg-black/95 px-6 py-6 backdrop-blur-md md:px-10">

          <div className="mx-auto flex max-w-5xl items-center gap-4">

            <span className="text-lg">
              🔍
            </span>

            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search LightLeak..."
              className="flex-1 bg-transparent text-lg outline-none placeholder:text-white/30"
            />

            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="text-sm uppercase tracking-widest text-white/60 transition hover:text-white"
            >
              Close
            </button>

          </div>

        </div>
      )}


      {/* ==================== HERO ==================== */}

      <section className="relative h-screen overflow-hidden">

        {heroImages.map((image, index) => (
          <Image
            key={image}
            src={image}
            alt={`LightLeak collection ${index + 1}`}
            fill
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
              index === currentSlide
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute bottom-16 left-6 z-10 md:bottom-20 md:left-10">

          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/80">
            LightLeak — Drop 01
          </p>

          <h1 className="max-w-5xl text-5xl font-bold uppercase leading-none md:text-8xl">
            Some days
            <br />
            are dark.
          </h1>

          <p className="mt-6 max-w-md text-sm leading-6 text-white/80 md:text-base">
            Different moods. Different sides. Same you.
          </p>

          <a
            href="#shop"
            className="mt-8 inline-block border border-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
          >
            Shop the drop
          </a>

        </div>


        {/* SLIDE INDICATORS */}

        <div className="absolute bottom-8 right-6 z-10 flex gap-2 md:right-10">

          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-1 transition-all duration-500 ${
                index === currentSlide
                  ? "w-10 bg-white"
                  : "w-5 bg-white/40"
              }`}
            />
          ))}

        </div>

      </section>


      {/* ==================== COLLECTIONS ==================== */}

      <section
        id="collections"
        className="px-6 py-24 md:px-10 md:py-32"
      >

        <div className="mb-12">

          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            Explore
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-6xl">
            Collections
          </h2>

        </div>


        <div className="grid gap-4 md:grid-cols-2">

          {[
            "T-Shirts",
            "Hoodies",
            "Sweatpants",
            "Accessories",
          ].map((category) => (

            <a
              key={category}
              href="#shop"
              className="group flex min-h-64 items-end border border-white/10 bg-white/[0.04] p-7 transition hover:bg-white/[0.09] md:min-h-80"
            >

              <div>

                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  LightLeak
                </p>

                <h3 className="mt-2 text-3xl font-medium uppercase md:text-4xl">
                  {category}
                </h3>

                <span className="mt-5 inline-block text-xs uppercase tracking-[0.25em] text-white/60 transition group-hover:translate-x-2">
                  Explore →
                </span>

              </div>

            </a>

          ))}

        </div>

      </section>


      {/* ==================== SHOP ==================== */}

      <section
        id="shop"
        className="px-6 pb-24 md:px-10 md:pb-32"
      >

        <div className="mb-12">

          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            Featured
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-6xl">
            The Drop
          </h2>

        </div>


        {searchQuery && (
          <p className="mb-8 text-sm text-white/50">
            Showing results for "{searchQuery}"
          </p>
        )}


        {filteredProducts.length === 0 ? (

          <div className="border border-white/10 px-6 py-20 text-center">

            <p className="text-lg">
              No LightLeak products found.
            </p>

            <p className="mt-2 text-sm text-white/40">
              Try searching for something else.
            </p>

          </div>

        ) : (

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {filteredProducts.map((product) => (

              <article
                key={product.id}
                className="group"
              >

                {/* PRODUCT IMAGE */}

                <div className="relative aspect-[4/5] overflow-hidden bg-white/[0.05] [perspective:1200px]">

                  <div
                    className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                      product.backImage
                        ? "group-hover:[transform:rotateY(180deg)]"
                        : ""
                    }`}
                  >

                    {/* FRONT */}

                    <div className="absolute inset-0 [backface-visibility:hidden]">

                      <Image
                        src={product.frontImage}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain transition duration-700 group-hover:scale-105"
                      />

                    </div>


                    {/* BACK */}

                    {product.backImage && (

                      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">

                        <Image
                          src={product.backImage}
                          alt={`${product.name} back`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain"
                        />

                      </div>

                    )}

                  </div>

                </div>


                {/* PRODUCT INFORMATION */}

                <div className="border-x border-b border-white/10 bg-white/[0.03] p-5">

                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-lg font-medium">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-white/50">
                    {(product.apparel ?? []).join(" · ")}
                  </p>

                  <p className="mt-4 text-sm">
                    {product.price}
                  </p>


                  {/* VIEW PRODUCT */}

                  <Link
                    href={`/product/${product.id}`}
                    className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
                  >
                    View product →
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>


      {/* ==================== ABOUT ==================== */}

      <section
        id="about"
        className="border-t border-white/10 px-6 py-24 md:px-10 md:py-32"
      >

        <div className="max-w-3xl">

          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            About LightLeak
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
            Wear what
            <br />
            feels like you.
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/60">
            LightLeak is built around expression, individuality and
            the different sides of who we are. Every piece is designed
            to carry its own mood.
          </p>

        </div>

      </section>


      {/* ==================== FOOTER ==================== */}

      <footer className="border-t border-white/10 px-6 py-10 md:px-10">

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <p className="text-sm tracking-[0.2em]">
            LIGHTLEAK
          </p>

          <p className="text-xs text-white/40">
            © 2026 LightLeak. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}
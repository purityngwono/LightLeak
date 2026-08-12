"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { products } from "../../data/products";

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;

  const product = products.find((item) => item.id === id);

  const [selectedImage, setSelectedImage] = useState<string | null>(
    product?.frontImage ?? null
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Black");

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            LightLeak
          </p>

          <h1 className="mt-4 text-4xl font-semibold">
            Product not found
          </h1>

          <Link
            href="/"
            className="mt-8 inline-block border border-white px-7 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
          >
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const galleryImages = [
    product.frontImage,
    ...(product.backImage ? [product.backImage] : []),
    ...(product.modelImages ?? []),
  ];

  const currentImage = selectedImage ?? product.frontImage;

  return (
    <main className="min-h-screen bg-black text-white">

      {/* ==================== HEADER ==================== */}

      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-10">

        <Link href="/">
          <Image
            src="/images/logo-website(laptop).png"
            alt="LightLeak"
            width={180}
            height={60}
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <div className="flex items-center gap-6">

          <Link
            href="/#shop"
            className="text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
          >
            Shop
          </Link>

          <button
            className="text-xl transition hover:opacity-60"
            aria-label="Shopping cart"
          >
            🛒
          </button>

        </div>

      </header>


      {/* ==================== PRODUCT ==================== */}

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-20">

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">


          {/* ==================== IMAGE GALLERY ==================== */}

          <div>

            {/* MAIN IMAGE */}

            <div className="relative aspect-[4/5] overflow-hidden bg-white/[0.04]">

              <Image
                src={currentImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />

            </div>


            {/* THUMBNAILS */}

            <div className="mt-4 grid grid-cols-4 gap-3">

              {galleryImages.map((image, index) => (

                <button
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image)}
                  className={`relative aspect-square overflow-hidden border transition ${
                    currentImage === image
                      ? "border-white"
                      : "border-white/10 hover:border-white/40"
                  }`}
                  aria-label={`View ${product.name} image ${index + 1}`}
                >

                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    sizes="150px"
                    className="object-contain"
                  />

                </button>

              ))}

            </div>

          </div>


          {/* ==================== PRODUCT INFO ==================== */}

          <div className="flex flex-col justify-center">

            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              {product.category}
            </p>

            <h1 className="mt-4 text-4xl font-semibold uppercase leading-tight md:text-6xl">
              {product.name}
            </h1>

            <p className="mt-6 text-xl">
              {product.price}
            </p>

            <div className="mt-8 h-px bg-white/10" />


            {/* DESCRIPTION */}

            <p className="mt-8 max-w-xl text-base leading-7 text-white/60">
              {product.description}
            </p>


            {/* APPAREL */}

            {(product.apparel ?? []).length > 0 && (

              <div className="mt-8">

                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Available as
                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  {(product.apparel ?? []).map((item) => (

                    <span
                      key={item}
                      className="border border-white/10 px-4 py-2 text-xs uppercase tracking-wider text-white/70"
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </div>

            )}


            {/* SIZE */}

            <div className="mt-8">

              <div className="flex items-center justify-between">

                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Size
                </p>

                <button className="text-xs text-white/40 underline hover:text-white">
                  Size guide
                </button>

              </div>

              <div className="mt-4 grid grid-cols-5 gap-2">

                {["XS", "S", "M", "L", "XL"].map((size) => (

                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border py-3 text-xs transition ${
                      selectedSize === size
                        ? "border-white bg-white text-black"
                        : "border-white/20 hover:border-white"
                    }`}
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>


            {/* COLOR */}

            <div className="mt-8">

              <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                Color
              </p>

              <div className="mt-4 flex gap-3">

                {["Black", "White"].map((color) => (

                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border px-5 py-3 text-xs uppercase tracking-wider transition ${
                      selectedColor === color
                        ? "border-white bg-white text-black"
                        : "border-white/20 hover:border-white"
                    }`}
                  >
                    {color}
                  </button>

                ))}

              </div>

            </div>


            {/* ADD TO CART */}

            <button
              onClick={() => {
                alert(
                  `${product.name}\nSize: ${selectedSize}\nColor: ${selectedColor}\n\nCart integration coming next.`
                );
              }}
              className="mt-10 w-full bg-white px-7 py-5 text-xs font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-white/80"
            >
              Add to cart
            </button>


            {/* SHIPPING */}

            <div className="mt-8 border-t border-white/10 pt-6">

              <div className="flex items-center justify-between py-3">

                <span className="text-sm text-white/60">
                  Shipping
                </span>

                <span className="text-sm">
                  Calculated at checkout
                </span>

              </div>

              <div className="flex items-center justify-between border-t border-white/10 py-3">

                <span className="text-sm text-white/60">
                  Returns
                </span>

                <span className="text-sm">
                  30 days
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ==================== BACK TO SHOP ==================== */}

      <section className="border-t border-white/10 px-6 py-12 md:px-10">

        <Link
          href="/#shop"
          className="text-xs uppercase tracking-[0.25em] text-white/50 transition hover:text-white"
        >
          ← Back to the drop
        </Link>

      </section>

    </main>
  );
}
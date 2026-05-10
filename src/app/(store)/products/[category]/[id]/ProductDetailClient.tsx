"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { handleWhatsAppOrder } from "@/app/actions";
import { FiChevronLeft, FiChevronRight, FiLoader } from "react-icons/fi";
import { toast } from "sonner";

export function ProductDetailClient({ product, images, sizes }: any) {
  const fallbackImage =
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80";
  const imageUrls = (Array.isArray(images) ? images : [])
    .map((img: any) => img?.publicUrl)
    .filter(Boolean) as string[];
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedImage = imageUrls[activeIndex] || fallbackImage;
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState(sizes[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);

  const basePrice = product.basePrice;
  const modifier = selectedSize ? selectedSize.priceModifier : 0;
  const discount = Number(product?.discountPct || 0) || 0;
  const hasDiscount = discount > 0;
  const unitPrice = basePrice + modifier;
  const discountedUnitPrice = unitPrice * (1 - discount / 100);
  const finalPrice = discountedUnitPrice * quantity;

  const canNavigate = imageUrls.length > 1;
  function goPrev() {
    if (!canNavigate) return;
    setActiveIndex((index) => (index - 1 + imageUrls.length) % imageUrls.length);
  }

  function goNext() {
    if (!canNavigate) return;
    setActiveIndex((index) => (index + 1) % imageUrls.length);
  }

  function handleZoomMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  }

  async function handleOrderClick() {
    setShowOrderConfirmation(true);
  }

  async function confirmOrder() {
    setShowOrderConfirmation(false);
    setLoading(true);
    try {
      const url = await handleWhatsAppOrder({
        productId: product.id,
        sizeId: selectedSize?.id,
        quantity,
        finalPrice,
        productName: product.name,
      });
      toast.success("Order initiated! Opening WhatsApp...");
      window.open(url, "_blank");
    } catch (e) {
      toast.error("Failed to initiate order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] py-12">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="sticky top-24 space-y-6 rounded-[2.5rem] border border-white/15 bg-slate-950/80 p-5 shadow-[0_30px_90px_-55px_rgba(0,0,0,0.45)] backdrop-blur-3xl">
          <div
            className="group relative cursor-zoom-in overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 shadow-xl shadow-black/20"
            onMouseMove={handleZoomMove}
            onMouseLeave={() => setZoomOrigin({ x: 50, y: 50 })}
          >
            <img
              src={selectedImage}
              alt={product.name}
              className="h-[520px] w-full object-cover transition-transform duration-200 ease-out will-change-transform group-hover:scale-[2]"
              style={{ transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }}
            />

            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 cursor-grab rounded-full border border-white/10 bg-black/40 p-3 text-white backdrop-blur transition hover:bg-black/60 active:cursor-grabbing"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-grab rounded-full border border-white/10 bg-black/40 p-3 text-white backdrop-blur transition hover:bg-black/60 active:cursor-grabbing"
                >
                  <FiChevronRight size={20} />
                </button>
              </>
            )}

            {hasDiscount && (
              <span className="absolute right-4 top-4 rounded-full border border-black/10 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-gray-950 shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-white/10 dark:bg-white/85 dark:text-gray-950">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails (disabled; keep for later) */}
          {/*
          <div className="grid gap-3 md:grid-cols-3">
            {images.map((img: any, index: number) => (
              <button
                key={img.id}
                onClick={() => setActiveIndex(index)}
                className={`overflow-hidden rounded-3xl border transition duration-200 ${
                  selectedImage === img.publicUrl
                    ? "border-accent shadow-[0_10px_30px_-15px_rgba(212,176,106,0.55)]"
                    : "border-white/10 hover:border-accent"
                }`}
              >
                <img src={img.publicUrl} alt="Product preview" className="h-24 w-full object-cover" />
              </button>
            ))}
          </div>
          */}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="space-y-8"
      >
        <div className="space-y-4">
          <span className="inline-flex rounded-full bg-accent-soft pr-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
            {product.categoryName}
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 dark:text-white">{product.name}</h1>
          <p className="max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-300">{product.description}</p>
        </div>

        <div className="grid gap-6 rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 text-slate-950 shadow-[0_30px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:shadow-[0_30px_80px_-45px_rgba(255,255,255,0.08)]">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">Price</p>
              <div className="mt-2 flex flex-wrap items-end gap-4">
                <p className="text-4xl font-semibold text-gray-950 dark:text-white">₹{finalPrice.toLocaleString("en-IN")}</p>
                {hasDiscount && (
                  <p className="pb-1 text-lg text-gray-500 line-through dark:text-gray-400">
                    ₹{(unitPrice * quantity).toLocaleString("en-IN")}
                  </p>
                )}
              </div>
            </div>
            {selectedSize && selectedSize.priceModifier !== 0 && (
              <div className="rounded-3xl border border-slate-200/70 bg-slate-100/80 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-gray-200">
                Variant fee {selectedSize.priceModifier > 0 ? `+₹${selectedSize.priceModifier}` : `-₹${Math.abs(selectedSize.priceModifier)}`}
              </div>
            )}
          </div>

          <div className="grid gap-5">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.32em] text-gray-400">Materials</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <span className="rounded-3xl bg-slate-100/80 px-4 py-3 text-sm text-slate-900 dark:bg-white/10 dark:text-gray-200">PLA</span>
                <span className="rounded-3xl bg-slate-100/80 px-4 py-3 text-sm text-slate-900 dark:bg-white/10 dark:text-gray-200">Resin</span>
                <span className="rounded-3xl bg-slate-100/80 px-4 py-3 text-sm text-slate-900 dark:bg-white/10 dark:text-gray-200">Nylon</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-700 sm:grid-cols-3 dark:text-gray-300">
              <div className="rounded-3xl bg-slate-100/80 px-4 py-3 dark:bg-white/10">Tolerance: ±0.1 mm</div>
              <div className="rounded-3xl bg-slate-100/80 px-4 py-3 dark:bg-white/10">Finish: Matte</div>
              <div className="rounded-3xl bg-slate-100/80 px-4 py-3 dark:bg-white/10">Delivery: 48-72 hrs</div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 shadow-[0_24px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl text-slate-950 dark:border-white/10 dark:bg-slate-950/80 dark:text-white">
          {sizes.length > 0 && (
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-gray-400">Variant selector</p>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size: any) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                      selectedSize?.id === size.id
                        ? "border-accent bg-accent text-black shadow-lg shadow-accent/20"
                        : "border-slate-200 bg-slate-100 text-slate-900 hover:border-accent"
                    }`}
                  >
                    {size.sizeLabel}
                    {size.priceModifier !== 0 && (
                      <span className="ml-2 text-xs font-medium text-gray-300">
                        {size.priceModifier > 0 ? `+₹${size.priceModifier}` : `-₹${Math.abs(size.priceModifier)}`}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="rounded-[1.75rem] border border-slate-200/70 bg-slate-100/80 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-gray-300">
              Quantity
            </div>
            <div className="flex items-center gap-4 bg-white px-3 py-2 dark:border-white/10 dark:bg-slate-900/70">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-900 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                -
              </button>
              <span className="min-w-[2rem] text-center text-lg font-semibold text-slate-900 dark:text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-900 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleOrderClick}
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <FiLoader className="animate-spin" size={16} />
                Processing...
              </span>
            ) : (
              "Order on WhatsApp"
            )}
          </button>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-slate-200/70 bg-slate-50/90 p-6 text-slate-900 shadow-[0_24px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80 dark:text-white">
          <div>
            <h2 className="text-sm uppercase tracking-[0.35em] text-gray-400">Technical specifications</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">Print volume</p>
              <p className="mt-2 text-sm text-slate-950 dark:text-white">200 x 200 x 200 mm</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">Layer height</p>
              <p className="mt-2 text-sm text-slate-950 dark:text-white">0.05 mm</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">Tolerance</p>
              <p className="mt-2 text-sm text-slate-950 dark:text-white">± 0.1 mm</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">Finish</p>
              <p className="mt-2 text-sm text-slate-950 dark:text-white">Matte / industrial</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Order Confirmation Dialog */}
      {showOrderConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-4 max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-950"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Your Order
            </h3>
            <div className="mt-4 space-y-3 rounded-lg bg-slate-50/50 p-4 dark:bg-slate-900/50">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Product:</span>
                <span className="font-medium text-gray-900 dark:text-white">{product.name}</span>
              </div>
              {selectedSize && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Size:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{selectedSize.sizeLabel}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Quantity:</span>
                <span className="font-medium text-gray-900 dark:text-white">{quantity}</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between text-sm font-semibold">
                <span className="text-gray-900 dark:text-white">Total:</span>
                <span className="text-accent">₹{finalPrice.toFixed(2)}</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              You&apos;ll be directed to WhatsApp to complete your order and discuss delivery details.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowOrderConfirmation(false)}
                className="flex-1 rounded-lg border border-white/20 bg-white/50 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-white/70 dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:hover:bg-slate-900"
              >
                Cancel
              </button>
              <button
                onClick={confirmOrder}
                disabled={loading}
                className="flex-1 rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <FiLoader className="animate-spin" size={14} />
                    Processing...
                  </span>
                ) : (
                  "Confirm & Order"
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

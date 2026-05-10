"use client";

import { useState } from "react";
import { getWhatsAppOrderUrl } from "@/lib/whatsapp";
import { createOrderAction } from "@/app/actions";

export function ProductDetailInteractive({
  product,
  sizes,
  whatsappNumber,
}: {
  product: any;
  sizes: any[];
  whatsappNumber: string;
}) {
  const [selectedSize, setSelectedSize] = useState(sizes[0] || null);
  const [quantity, setQuantity] = useState(1);

  const basePrice = product.basePrice;
  const discountPct = product.discountPct || 0;
  const sizeModifier = selectedSize?.priceModifier || 0;
  const unitPrice = (basePrice + sizeModifier) * (1 - discountPct / 100);
  const totalPrice = unitPrice * quantity;

  const handleWhatsAppOrder = async () => {
    // 1. Create order record in D1
    await createOrderAction({
      productId: product.id,
      sizeLabel: selectedSize?.sizeLabel,
      quantity,
      finalPrice: totalPrice,
    });

    // 2. Redirect to WhatsApp
    const url = getWhatsAppOrderUrl({
      productName: product.name,
      sizeLabel: selectedSize?.sizeLabel,
      quantity,
      finalPrice: totalPrice,
      productUrl: window.location.href,
      whatsappNumber,
    });
    window.open(url, "_blank");
  };

  return (
    <div className="flex flex-col gap-8">
      {sizes.length > 0 && (
        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold uppercase tracking-wider text-gray-900">Select Variant</label>
          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size)}
                className={`px-6 py-3 rounded-full border text-sm font-semibold transition-all ${selectedSize?.id === size.id
                  ? "bg-gray-900 text-white border-gray-900 shadow-md scale-[1.02]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-900 hover:text-gray-900"
                  }`}
              >
                {size.sizeLabel}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-900">Quantity</label>
        <div className="flex items-center gap-6 p-2 border border-gray-200 w-fit rounded-full bg-gray-50">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all font-bold text-gray-600"
          >
            -
          </button>
          <span className="w-6 text-center font-bold text-gray-900">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all font-bold text-gray-600"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col gap-3">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Unit Price:</span>
          <span className="font-medium">Rs. {unitPrice.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-xl font-extrabold text-gray-900 border-t border-gray-200 pt-3 mt-1">
          <span>Total:</span>
          <span>Rs. {totalPrice.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <button
        onClick={handleWhatsAppOrder}
        className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 flex items-center justify-center gap-3 transform active:scale-[0.98]"
      >
        Order on WhatsApp
      </button>
    </div>
  );
}

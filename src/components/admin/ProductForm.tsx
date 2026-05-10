/* eslint-disable @next/next/no-img-element */

"use client";

import { useEffect, useState } from "react";
import { upsertProductAction } from "@/app/actions";
import { toast } from "sonner";
import { FiPlus, FiTrash2, FiUpload } from "react-icons/fi";
import { useRouter } from "next/navigation";

export function ProductForm({
  product,
  categories,
  existingSizes = [],
  existingImages = [],
}: {
  product?: any;
  categories: any[];
  existingSizes?: any[];
  existingImages?: any[];
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [sizes, setSizes] = useState(existingSizes);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isFavorite, setIsFavorite] = useState(Boolean(product?.isFavorite));

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const basePriceRaw = formData.get("basePrice");
    const discountRaw = formData.get("discountPct");
    const basePrice = Number.parseFloat((basePriceRaw ?? "").toString());
    const discountPct = Number.parseFloat((discountRaw ?? "0").toString() || "0");

    if (!Number.isFinite(basePrice) || basePrice < 0) {
      toast.error("Base price must be a valid non-negative number.");
      setLoading(false);
      return;
    }

    if (!Number.isFinite(discountPct) || discountPct < 0 || discountPct > 100) {
      toast.error("Discount must be a number between 0 and 100.");
      setLoading(false);
      return;
    }

    const normalizedSizes = sizes.map((size: any) => ({
      sizeLabel: (size.sizeLabel ?? "").toString().trim(),
      priceModifier: Number.parseFloat((size.priceModifier ?? 0).toString()) || 0,
      stock: Number.parseInt((size.stock ?? 0).toString(), 10) || 0,
    }));

    if (normalizedSizes.some((s: any) => !s.sizeLabel)) {
      toast.error("Each variant must have a label.");
      setLoading(false);
      return;
    }

    if (normalizedSizes.some((s: any) => !Number.isFinite(s.priceModifier) || !Number.isFinite(s.stock) || s.stock < 0)) {
      toast.error("Variant price modifiers and stock must be valid numbers.");
      setLoading(false);
      return;
    }

    const data = {
      id: product?.id,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      categoryId: formData.get("categoryId") as string,
      basePrice,
      discountPct,
      isFavorite: isFavorite ? 1 : 0,
    };

    try {
      await upsertProductAction(data, files, normalizedSizes);
      toast.success(product ? "Product updated!" : "Product created!");
      router.push("/admin/products");
    } catch (error) {
      toast.error("Failed to save product.");
    } finally {
      setLoading(false);
    }
  }

  function addSize() {
    setSizes([...sizes, { sizeLabel: "", priceModifier: 0, stock: 0 }]);
  }

  function updateSize(index: number, field: string, value: any) {
    const newSizes = [...sizes];
    newSizes[index] = { ...newSizes[index], [field]: value };
    setSizes(newSizes);
  }

  function removeSize(index: number) {
    setSizes(sizes.filter((_, i) => i !== index));
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8" aria-busy={loading}>
      <div className="lg:col-span-2 flex flex-col gap-8">
        {/* Basic Info */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold border-b pb-4">Basic Information</h3>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Product Name</label>
            <input
              required
              disabled={loading}
              name="name"
              defaultValue={product?.name}
              placeholder="e.g. Master Sword Prop"
              className="px-4 py-2 border rounded-md outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              disabled={loading}
              name="description"
              rows={6}
              defaultValue={product?.description}
              placeholder="Detailed description of the product..."
              className="px-4 py-2 border rounded-md outline-none focus:ring-1 focus:ring-primary resize-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold border-b pb-4">Variants (Sizes & Stock)</h3>
          <div className="flex flex-col gap-4">
            {sizes.map((size, index) => (
              <div key={index} className="grid grid-cols-3 sm:grid-cols-4 gap-4 items-end border p-4 rounded-lg bg-muted/20">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Label</label>
                  <input
                    required
                    value={size.sizeLabel}
                    onChange={(e) => updateSize(index, "sizeLabel", e.target.value)}
                    placeholder="S, M, L..."
                    className="px-3 py-1.5 border rounded-md text-sm outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Price Mod (+/-)</label>
                  <input
                    type="number"
                    value={size.priceModifier}
                    onChange={(e) => updateSize(index, "priceModifier", parseFloat(e.target.value))}
                    className="px-3 py-1.5 border rounded-md text-sm outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Stock</label>
                  <input
                    type="number"
                    value={size.stock}
                    onChange={(e) => updateSize(index, "stock", parseInt(e.target.value))}
                    className="px-3 py-1.5 border rounded-md text-sm outline-none"
                  />
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => removeSize(index)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors w-fit self-center disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
            <button
              type="button"
              disabled={loading}
              onClick={addSize}
              className="flex items-center gap-2 text-sm text-primary font-bold hover:underline w-fit disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiPlus /> Add Variant
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Organization & Pricing */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-6 h-fit">
          <h3 className="font-bold border-b pb-4">Details</h3>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Category</label>
            <select
              required
              disabled={loading}
              name="categoryId"
              defaultValue={product?.categoryId}
              className="px-4 py-2 border rounded-md outline-none bg-background disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Base Price (₹)</label>
            <input
              required
              disabled={loading}
              name="basePrice"
              type="number"
              step="0.01"
              min="0"
              defaultValue={product?.basePrice}
              className="px-4 py-2 border rounded-md outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Discount (%)</label>
            <input
              disabled={loading}
              name="discountPct"
              type="number"
              min="0"
              max="100"
              defaultValue={product?.discountPct || 0}
              className="px-4 py-2 border rounded-md outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <label className="flex items-center gap-3 rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm font-semibold text-gray-900">
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              disabled={loading}
              className="h-4 w-4 accent-black"
            />
            Mark as favourite (featured)
          </label>
        </div>

        {/* Media */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-4 h-fit">
          <h3 className="font-bold border-b pb-4">Media</h3>

          {/* Existing Images */}
          {existingImages.length > 0 && (
            <div className="flex flex-col gap-3">
              <label className="text-sm font-medium text-muted-foreground">Current Images</label>
              <div className="grid grid-cols-3 gap-2">
                {existingImages.map((img: any) => (
                  <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden border bg-muted">
                    <img src={img.publicUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Upload New Images</label>
            <div className="relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-2 hover:border-primary transition-all cursor-pointer group">
              <input
                disabled={loading}
                type="file"
                multiple
                onChange={(e) => {
                  const newFiles = Array.from(e.target.files || []);
                  setFiles((prev) => [...prev, ...newFiles]);
                }}
                className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <FiUpload />
              </div>
              <span className="text-xs font-bold text-gray-900">Add Photos</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Multiple selection allowed</span>
            </div>

            {/* New Selection Preview */}
            {files.length > 0 && (
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Newly Selected ({files.length})</label>
                  <button
                    type="button"
                    onClick={() => setFiles([])}
                    className="text-[10px] text-red-500 font-bold hover:underline"
                  >
                    Clear All
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {previews.map((preview, i) => (
                    <div key={i} className="group relative aspect-square rounded-lg overflow-hidden border-2 border-primary/20 bg-muted">
                      <img src={preview} alt={files[i]?.name || `Preview ${i + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setFiles(files.filter((_, index) => index !== i));
                          setPreviews(previews.filter((_, index) => index !== i));
                        }}
                        className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                      >
                        <FiTrash2 size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md"
        >
          {loading ? "Saving..." : (product ? "Update Product" : "Publish Product")}
        </button>
      </div>
    </form>
  );
}

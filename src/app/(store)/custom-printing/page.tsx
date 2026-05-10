"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { createInquiryAction } from "@/app/actions";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";
import { toast } from "sonner";
import { FiCheck, FiLoader } from "react-icons/fi";

export default function CustomPrintingPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState<FormData | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const form = event.currentTarget;
    const data = new FormData(form);
    
    // Show confirmation dialog
    setFormData(data);
    setShowConfirmation(true);
  };

  const confirmSubmit = async () => {
    if (!formData) return;

    setShowConfirmation(false);
    setLoading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 30;
        });
      }, 200);

      const result = await createInquiryAction(formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      if (typeof result !== "string") {
        toast.error(result?.error || "Something went wrong. Please try again.");
        setLoading(false);
        setUploadProgress(0);
        return;
      }

      toast.success("Inquiry submitted successfully!");
      setSuccess(true);

      setTimeout(() => {
        window.open(result, "_blank");
        setSuccess(false);
        setLoading(false);
        setUploadProgress(0);
        setFileName(null);
      }, 1000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      setLoading(false);
      setUploadProgress(0);
    }
  };

  const onDragOver = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
    }
  }, []);

  if (success) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-20 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl rounded-[2.25rem] border border-white/15 bg-white/90 p-12 text-center shadow-[0_40px_80px_-50px_rgba(15,15,15,0.32)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80"
        >
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent shadow-lg shadow-accent/20">
            <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-gray-950 dark:text-white">Inquiry Sent</h1>
          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
            We received your upload and created an inquiry. Continue the conversation in WhatsApp to finalize materials and delivery.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="mt-10 inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100 dark:border-white/10 dark:bg-slate-900 dark:text-white"
          >
            Submit another request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-6 sm:px-12 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-3xl space-y-4 text-left">
          <p className="text-sm uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">Custom print request</p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-5xl lg:text-6xl">
            Upload your 3D model for premium manufacturing.
          </h1>
          <p className="text-base leading-8 text-gray-600 dark:text-gray-300">
            Share your STL, OBJ, or STEP file and get a professional quote with engineering guidance, material suggestions, and a fast WhatsApp ordering flow.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-[2.5rem] border border-white/15 p-8 shadow-[0_40px_120px_-45px_rgba(15,15,15,0.24)]"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Your Name
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Asha Srinivasan"
                  className="rounded-3xl border border-slate-200 bg-white/95 px-5 py-4 text-sm text-gray-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10 dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                />
              </label>
              <label className="flex flex-col gap-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Email Address
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="asha@studio.com"
                  className="rounded-3xl border border-slate-200 bg-white/95 px-5 py-4 text-sm text-gray-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10 dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                />
              </label>
            </div>

            <div className="mt-6 grid gap-6">
              <label className="flex flex-col gap-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Phone number
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="rounded-3xl border border-slate-200 bg-white/95 px-5 py-4 text-sm text-gray-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10 dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                />
              </label>
              <label className="flex flex-col gap-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Project brief
                <textarea
                  name="notes"
                  rows={5}
                  placeholder="Material, dimensions, tolerance, finish preferences..."
                  className="min-h-[160px] rounded-3xl border border-slate-200 bg-white/95 px-5 py-4 text-sm text-gray-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10 dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                />
              </label>
            </div>

            <label
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`group relative mt-6 flex cursor-pointer flex-col rounded-[2rem] border-2 border-dashed bg-slate-50/90 p-10 text-center transition duration-300 dark:border-white/10 dark:bg-slate-950/70 ${
                isDragging ? "border-accent text-accent" : "border-slate-200/70 text-gray-700 dark:text-gray-300"
              }`}
            >
              <input
                name="file"
                type="file"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
                className="absolute inset-0 h-full w-full opacity-0"
              />
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gray-100 text-2xl text-gray-500 shadow-sm transition dark:bg-slate-900 dark:text-gray-200">
                +
              </span>
              <div className="mt-6 space-y-3">
                <p className="text-lg font-semibold text-gray-950 dark:text-white">Drag & drop your 3D file here</p>
                <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                  Supported formats: STL, OBJ, STEP, IGES. Maximum 50MB.
                </p>
                {fileName && <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Selected file: {fileName}</p>}
              </div>
            </label>

            {/* Upload Progress */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 space-y-3 rounded-lg bg-slate-900/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white flex items-center gap-2">
                    <FiLoader className="animate-spin" size={16} />
                    {uploadProgress >= 100 ? "Processing..." : "Uploading..."}
                  </span>
                  <span className="text-xs text-gray-400">{Math.round(uploadProgress)}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(uploadProgress, 99)}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-accent"
                  />
                </div>
              </motion.div>
            )}

            <button
              disabled={loading}
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-4 text-base font-semibold text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <FiLoader className="animate-spin" size={16} />
                  Processing...
                </span>
              ) : (
                "Submit inquiry & open WhatsApp"
              )}
            </button>
          </form>

          <aside className="rounded-[2.5rem] border border-white/15 bg-slate-950/80 p-8 text-white shadow-[0_40px_120px_-50px_rgba(0,0,0,0.5)] backdrop-blur-3xl">
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-400">Delivery</p>
                <p className="mt-2 text-lg font-semibold text-white">Priority production workflow</p>
              </div>
              <span className="rounded-2xl bg-accent/10 px-3 py-2 text-sm font-semibold text-accent">Fast quote</span>
            </div>

            <div className="mt-8 space-y-6">
              {[
                { title: "Step 1", description: "Upload your model and project requirements." },
                { title: "Step 2", description: "Our engineering team evaluates tolerances and materials." },
                { title: "Step 3", description: "Receive a curated WhatsApp quote and final production plan." },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-400">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-gray-200">{item.description}</p>
                </div>
              ))}
            </div>
          </aside>
        </motion.div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-4 max-w-sm rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-950"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Submission
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {fileName && (
                <span>
                  You&apos;re about to submit <span className="font-semibold">{fileName}</span> for custom printing. Our team will review your project and contact you within 24 hours.
                </span>
              )}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 rounded-lg border border-white/20 bg-white/50 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-white/70 dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:hover:bg-slate-900"
              >
                Cancel
              </button>
              <button
                onClick={confirmSubmit}
                className="flex-1 rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                Confirm & Submit
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

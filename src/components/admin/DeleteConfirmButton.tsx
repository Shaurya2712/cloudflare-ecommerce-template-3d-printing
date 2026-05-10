"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui";

interface DeleteConfirmButtonProps {
  action: (id: string) => Promise<void>;
  id: string;
  itemName: string;
  title?: string;
  description?: string;
  triggerTitle?: string;
  triggerClassName?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  warningMessage?: string;
  successMessage?: string;
}

export function DeleteConfirmButton({
  action,
  id,
  itemName,
  title = "Delete item",
  description = "This action cannot be undone.",
  triggerTitle = "Delete",
  triggerClassName = "p-2 hover:bg-red-50 rounded-md transition-colors text-red-500",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  disabled = false,
  warningMessage,
  successMessage,
}: DeleteConfirmButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleConfirm = async () => {
    if (disabled) return;
    setIsLoading(true);

    try {
      await action(id);
      toast.success(successMessage ?? `${itemName} deleted successfully.`);
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete item.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={triggerClassName}
          title={triggerTitle}
          disabled={disabled}
        >
          <FiTrash2 />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {warningMessage ?? description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              {cancelLabel}
            </button>
          </DialogClose>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={disabled || isLoading}
            className="inline-flex h-11 items-center justify-center rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            {isLoading ? "Deleting..." : confirmLabel}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

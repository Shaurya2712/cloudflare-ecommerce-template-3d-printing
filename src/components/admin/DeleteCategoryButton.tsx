"use client";

import { deleteCategoryAction } from "@/app/actions";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

interface DeleteCategoryButtonProps {
  categoryId: string;
  categoryName: string;
  productCount: number;
}

export function DeleteCategoryButton({ categoryId, categoryName, productCount }: DeleteCategoryButtonProps) {
  const disabled = productCount > 0;

  return (
    <DeleteConfirmButton
      action={deleteCategoryAction}
      id={categoryId}
      itemName={`Category ${categoryName}`}
      title="Delete category"
      description={`Delete ${categoryName}? This action cannot be undone.`}
      warningMessage={
        disabled
          ? `Cannot delete "${categoryName}" because it contains ${productCount} product(s). Please move or delete the products first.`
          : undefined
      }
      triggerTitle="Delete category"
      triggerClassName="inline-flex items-center justify-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-600 transition hover:bg-red-100"
      confirmLabel="Delete category"
      cancelLabel="Nevermind"
      disabled={disabled}
      successMessage={`Category "${categoryName}" deleted successfully.`}
    />
  );
}

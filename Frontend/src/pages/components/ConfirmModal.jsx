import React from "react";
import { createPortal } from "react-dom";

const ConfirmModal = ({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/20 backdrop-blur-[2px] p-4"
      onClick={() => {
        if (!loading) onCancel();
      }}
    >
      <div
        className="modern-panel w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600">{message}</p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            className="btn-modern btn-modern-ghost"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className="btn-modern btn-modern-primary"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ConfirmModal;

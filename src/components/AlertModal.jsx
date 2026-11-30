/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { XMarkIcon, CheckCircleIcon, ExclamationCircleIcon, InformationCircleIcon } from "@heroicons/react/24/outline";

const ToastIcons = {
  success: CheckCircleIcon,
  error: ExclamationCircleIcon,
  warning: ExclamationCircleIcon,
  info: InformationCircleIcon,
};

const ToastConfigs = {
  success: { bg: "bg-green-50", border: "border-green-200", iconColor: "text-green-500" },
  error: { bg: "bg-red-50", border: "border-red-200", iconColor: "text-red-500" },
  warning: { bg: "bg-yellow-50", border: "border-yellow-200", iconColor: "text-yellow-500" },
  info: { bg: "bg-blue-50", border: "border-blue-200", iconColor: "text-blue-500" },
};

const AlertConfigs = {
  success: { icon: CheckCircleIcon, bg: "bg-green-50", border: "border-green-200", iconColor: "text-green-500", titleColor: "text-green-800", btnColor: "bg-green-600 hover:bg-green-700" },
  error: { icon: ExclamationCircleIcon, bg: "bg-red-50", border: "border-red-200", iconColor: "text-red-500", titleColor: "text-red-800", btnColor: "bg-red-600 hover:bg-red-700" },
  warning: { icon: ExclamationCircleIcon, bg: "bg-yellow-50", border: "border-yellow-200", iconColor: "text-yellow-500", titleColor: "text-yellow-800", btnColor: "bg-yellow-600 hover:bg-yellow-700" },
  info: { icon: InformationCircleIcon, bg: "bg-blue-50", border: "border-blue-200", iconColor: "text-blue-500", titleColor: "text-blue-800", btnColor: "bg-blue-600 hover:bg-blue-700" },
  confirm: { icon: InformationCircleIcon, bg: "bg-blue-50", border: "border-blue-200", iconColor: "text-blue-500", titleColor: "text-blue-800", btnColor: "bg-blue-600 hover:bg-blue-700" },
};

export function AlertModal({
  isOpen,
  onClose,
  type = "info",
  title = "",
  message = "",
  confirmText = "Ya",
  cancelText = "Batal",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  const c = AlertConfigs[type];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="alert-title">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={type !== "confirm" ? onClose : undefined}
      />

      <div className={`relative w-full max-w-md ${c.bg} ${c.border} border rounded-2xl shadow-xl animate-in fade-in zoom-in-95`}>
        <div className="p-6 text-center">
          <div className="mx-auto mb-4">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${c.iconColor}10`}>
              <c.icon className={`w-8 h-8 ${c.iconColor}`} aria-hidden="true" />
            </div>
          </div>

          {title && (
            <h3 id="alert-title" className={`text-lg font-bold ${c.titleColor} mb-2`}>
              {title}
            </h3>
          )}

          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{message}</p>
        </div>

        <div className={`border-t ${c.border} p-4 ${type === "confirm" ? "flex gap-3 justify-center" : "flex justify-center"}`}>
          {type === "confirm" ? (
            <>
              <button
                onClick={() => { onCancel?.(); onClose(); }}
                className="flex-1 max-w-xs px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
              >
                {cancelText}
              </button>
              <button
                onClick={() => { onConfirm?.(); onClose(); }}
                className="flex-1 max-w-xs px-5 py-2.5 rounded-xl text-white font-semibold transition"
                style={{ backgroundColor: c.btnColor.split(" ")[0] }}
              >
                {confirmText}
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="w-full max-w-xs px-5 py-2.5 rounded-xl text-white font-semibold transition"
              style={{ backgroundColor: c.btnColor.split(" ")[0] }}
            >
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed top-5 right-5 z-[300] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => {
        const Icon = ToastIcons[toast.type];
        const cfg = ToastConfigs[toast.type];
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-in slide-in-from-right-full duration-300 ${cfg.bg} ${cfg.border} border rounded-xl shadow-lg p-4 min-w-[280px] max-w-md flex items-start gap-3`}
            role="alert"
            aria-live="polite"
          >
            <div className={`flex-shrink-0 w-5 h-5 mt-0.5 ${cfg.iconColor}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              {toast.title && <p className="font-semibold text-gray-900">{toast.title}</p>}
              <p className="text-sm text-gray-700 mt-0.5">{toast.message}</p>
            </div>
            <button
              onClick={() => onRemove(toast.id)}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition"
              aria-label="Tutup"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = ({ type = "info", title, message, duration = 4000 }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    if (duration > 0) {
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
    }
    return id;
  };

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const success = (title, message, duration) => showToast({ type: "success", title, message, duration });
  const error = (title, message, duration) => showToast({ type: "error", title, message, duration });
  const warning = (title, message, duration) => showToast({ type: "warning", title, message, duration });
  const info = (title, message, duration) => showToast({ type: "info", title, message, duration });

  return { toasts, showToast, removeToast, success, error, warning, info };
}
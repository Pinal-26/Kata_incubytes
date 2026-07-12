import { useToast } from "../context/ToastContext";

const typeStyles = {
  success: "bg-emerald-600 border-emerald-400",
  error: "bg-rose-600 border-rose-400",
  warning: "bg-amber-500 border-amber-300",
  info: "bg-slate-800 border-slate-500",
};

const typeIcon = {
  success: "✓",
  error: "✕",
  warning: "!",
  info: "i",
};

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[90vw] max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="alert"
          className={`flex items-start gap-3 text-white border-l-4 rounded-md shadow-lg px-4 py-3 animate-[slideIn_0.2s_ease-out] ${
            typeStyles[toast.type] || typeStyles.info
          }`}
        >
          <span className="font-bold leading-5">{typeIcon[toast.type] || "i"}</span>
          <p className="flex-1 text-sm leading-5">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-white/80 hover:text-white text-sm leading-5"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
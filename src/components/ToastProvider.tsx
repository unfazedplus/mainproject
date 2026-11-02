import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { ToastContext, type ToastType } from '../hooks/useToast';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

const toastStyles: Record<ToastType, { icon: typeof Info; className: string }> = {
  success: {
    icon: CheckCircle2,
    className: 'border-green-200 text-green-700 dark:border-green-900 dark:text-green-300',
  },
  error: {
    icon: AlertCircle,
    className: 'border-red-200 text-red-700 dark:border-red-900 dark:text-red-300',
  },
  warning: {
    icon: TriangleAlert,
    className: 'border-amber-200 text-amber-700 dark:border-amber-900 dark:text-amber-300',
  },
  info: {
    icon: Info,
    className: 'border-blue-200 text-blue-700 dark:border-blue-900 dark:text-blue-300',
  },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const dismissToast = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info', duration = 4000) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((current) => [...current.slice(-3), { id, message, type }]);

    const timer = setTimeout(() => {
      timers.current.delete(id);
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, duration);
    timers.current.set(id, timer);
  }, []);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const contextValue = useMemo(() => ({ showToast, dismissToast }), [dismissToast, showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-3 top-3 z-[100] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-4 sm:top-4 sm:w-full sm:max-w-sm sm:items-stretch"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => {
          const { icon: Icon, className } = toastStyles[toast.type];
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-surface p-3 text-sm shadow-custom animate-slide-up ${className}`}
              role={toast.type === 'error' ? 'alert' : 'status'}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="min-w-0 flex-1 whitespace-pre-line leading-5 text-ink">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-secondary hover:text-ink"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

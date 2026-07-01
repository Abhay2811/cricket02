import toast from 'react-hot-toast';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const toastStyles = {
  success: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  error: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
  warning: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
};

type ToastType = keyof typeof toastStyles;

interface ShowToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
}

export function showToast({ message, type = 'info', duration = 3000 }: ShowToastOptions) {
  const { icon: Icon, color, bg } = toastStyles[type];

  toast.custom((t) => (
    <div
      className={`${bg} flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 ${
        t.visible ? 'animate-enter' : 'animate-leave'
      }`}
    >
      <Icon className={`w-5 h-5 ${color}`} />
      <p className="text-sm text-gray-800 dark:text-gray-200">{message}</p>
      <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
        <X className="w-4 h-4 text-gray-400" />
      </button>
    </div>
  ), { duration });
}

export default toast;

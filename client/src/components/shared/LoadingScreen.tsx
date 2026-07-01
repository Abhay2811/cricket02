import { Goal } from 'lucide-react';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center">
      <Goal className="w-12 h-12 text-emerald-600 animate-bounce" />
      <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm">{message}</p>
    </div>
  );
}

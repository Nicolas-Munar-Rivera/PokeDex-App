import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description: string;
  onRetry?: () => void;
}

export function ErrorState({ title = 'Algo salió mal', description, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-rose-100 bg-rose-50/80 p-8 text-center">
      <div className="mb-4 rounded-2xl bg-white p-4 text-rose-500 shadow-sm">
        <AlertTriangle aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold text-rose-950">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-rose-700">{description}</p>
      {onRetry ? (
        <Button className="mt-5" variant="danger" size="sm" onClick={onRetry}>
          Reintentar
        </Button>
      ) : null}
    </div>
  );
}

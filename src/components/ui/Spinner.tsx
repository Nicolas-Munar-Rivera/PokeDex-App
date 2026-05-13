interface SpinnerProps {
  label?: string;
}

export function Spinner({ label = 'Cargando información' }: SpinnerProps) {
  return (
    <div className="flex items-center justify-center gap-3 py-8 text-sm font-medium text-slate-500" role="status" aria-live="polite">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
      <span>{label}</span>
    </div>
  );
}

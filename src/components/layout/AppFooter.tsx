import { APP_CONFIG } from '@/config/app.config';

export function AppFooter() {
  return (
    <footer className="mt-5 border-t border-slate-200/70 pt-3 text-[10px] leading-4 text-slate-400 sm:text-[11px]">
      <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p>
          Versión {APP_CONFIG.version} · Desarrollado por{' '}
          <span className="font-medium text-slate-500">{APP_CONFIG.developer}</span>
        </p>

        <p className="max-w-3xl">
          Tecnologías: {APP_CONFIG.technologies.join(' · ')}
        </p>
      </div>
    </footer>
  );
}

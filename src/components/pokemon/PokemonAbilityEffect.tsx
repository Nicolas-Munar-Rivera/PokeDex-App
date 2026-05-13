'use client';

import { Sparkles } from 'lucide-react';
import { ErrorState } from '@/components/ui/ErrorState';
import { Spinner } from '@/components/ui/Spinner';
import { useAbilityDetail } from '@/features/pokemon/hooks/useAbilityDetail';

interface PokemonAbilityEffectProps {
  abilityUrl: string | null;
  abilityName: string | null;
}

export function PokemonAbilityEffect({ abilityUrl, abilityName }: PokemonAbilityEffectProps) {
  const { data, isLoading, isError, refetch } = useAbilityDetail(abilityUrl);

  if (!abilityUrl || !abilityName) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
        Selecciona una habilidad para consultar el efecto que produce.
      </div>
    );
  }

  if (isLoading) {
    return <Spinner label="Consultando efecto de la habilidad" />;
  }

  if (isError) {
    return <ErrorState description="No fue posible consultar el efecto de esta habilidad." onRetry={() => void refetch()} />;
  }

  if (!data) return null;

  return (
    <article className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white p-3 text-indigo-600 shadow-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">Efecto de habilidad</p>
          <h4 className="text-lg font-black text-slate-950">{data.displayName}</h4>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-indigo-950">{data.shortEffect}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{data.effect}</p>
      <p className="mt-4 text-xs font-semibold text-slate-400">Idioma usado: {data.language.toUpperCase()}</p>
    </article>
  );
}

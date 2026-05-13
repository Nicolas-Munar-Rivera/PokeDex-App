'use client';

import Image from 'next/image';
import { Activity, Dna, Ruler, Weight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type { PokemonAbility, PokemonListItem } from '@/features/pokemon/types/pokemon.types';
import { formatHeightFromDecimeters, formatPokemonId, formatWeightFromHectograms } from '@/features/pokemon/utils/pokemonFormatters';
import { PokemonAbilityEffect } from './PokemonAbilityEffect';

interface PokemonDetailModalProps {
  pokemon: PokemonListItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const typeToneByIndex = ['blue', 'emerald', 'violet', 'amber', 'rose', 'cyan'] as const;

export function PokemonDetailModal({ pokemon, isOpen, onClose }: PokemonDetailModalProps) {
  const [selectedAbility, setSelectedAbility] = useState<PokemonAbility | null>(null);

  useEffect(() => {
    setSelectedAbility(null);
  }, [pokemon?.id]);

  if (!pokemon) return null;

  return (
    <Modal title={`Detalle de ${pokemon.displayName}`} isOpen={isOpen} onClose={onClose}>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-6 text-center shadow-inner">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-slate-400">{formatPokemonId(pokemon.id)}</p>
          <div className="relative mx-auto mt-4 flex h-56 w-56 items-center justify-center rounded-[2rem] bg-white shadow-xl shadow-slate-200/70 ring-1 ring-slate-100">
            <Image src={pokemon.imageUrl} alt={`Imagen de ${pokemon.displayName}`} width={220} height={220} className="object-contain p-4" priority unoptimized={pokemon.imageUrl.endsWith('.svg')} />
          </div>
          <h3 className="mt-5 text-3xl font-black text-slate-950">{pokemon.displayName}</h3>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {pokemon.types.map((type, index) => (
              <Badge key={type} tone={typeToneByIndex[index % typeToneByIndex.length]}>
                {type}
              </Badge>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3 text-slate-500">
                <Weight className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-black uppercase tracking-[0.18em]">Peso</span>
              </div>
              <p className="mt-3 text-2xl font-black text-slate-950">{formatWeightFromHectograms(pokemon.weight)}</p>
            </div>
            <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3 text-slate-500">
                <Ruler className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-black uppercase tracking-[0.18em]">Altura</span>
              </div>
              <p className="mt-3 text-2xl font-black text-slate-950">{formatHeightFromDecimeters(pokemon.height)}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                <Dna className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Habilidades</p>
                <p className="text-sm text-slate-500">Haz clic sobre una habilidad para consultar sus efectos.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {pokemon.abilities.map((ability) => (
                <Button
                  key={ability.url}
                  variant={selectedAbility?.url === ability.url ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedAbility(ability)}
                  aria-pressed={selectedAbility?.url === ability.url}
                >
                  <Activity className="h-4 w-4" aria-hidden="true" />
                  {ability.displayName}
                  {ability.isHidden ? <span className="text-[10px] opacity-70">Oculta</span> : null}
                </Button>
              ))}
            </div>
          </div>

          <PokemonAbilityEffect abilityUrl={selectedAbility?.url ?? null} abilityName={selectedAbility?.displayName ?? null} />
        </section>
      </div>
    </Modal>
  );
}

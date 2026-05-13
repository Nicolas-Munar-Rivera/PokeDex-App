'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { PokemonListItem } from '@/features/pokemon/types/pokemon.types';
import { formatPokemonId, formatWeightFromHectograms } from '@/features/pokemon/utils/pokemonFormatters';
import { PokemonTableRow } from './PokemonTableRow';

interface PokemonTableProps {
  items: PokemonListItem[];
  onOpenDetail: (pokemon: PokemonListItem) => void;
}

const typeToneByIndex = ['blue', 'emerald', 'violet', 'amber', 'rose', 'cyan'] as const;

export function PokemonTable({ items, onOpenDetail }: PokemonTableProps) {
  return (
    <div>
      <div className="hidden overflow-hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/80 text-xs uppercase tracking-[0.18em] text-slate-400">
              <th scope="col" className="px-5 py-4 font-black">Pokémon</th>
              <th scope="col" className="px-5 py-4 font-black">Tipo</th>
              <th scope="col" className="hidden px-5 py-4 font-black lg:table-cell">Peso</th>
              <th scope="col" className="px-5 py-4 text-right font-black">Acción</th>
            </tr>
          </thead>
          <tbody>
            {items.map((pokemon) => (
              <PokemonTableRow key={pokemon.id} pokemon={pokemon} onOpenDetail={onOpenDetail} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {items.map((pokemon) => (
          <article key={pokemon.id} className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-4">
              <button
                type="button"
                onDoubleClick={() => onOpenDetail(pokemon)}
                className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-100 to-white shadow-inner ring-1 ring-slate-200"
                aria-label={`Abrir detalle de ${pokemon.displayName} con doble clic`}
                title="Doble clic para abrir detalle"
              >
                <Image src={pokemon.imageUrl} alt={`Imagen de ${pokemon.displayName}`} width={86} height={86} className="object-contain p-1" unoptimized={pokemon.imageUrl.endsWith('.svg')} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{formatPokemonId(pokemon.id)}</p>
                <h3 className="mt-1 text-lg font-black text-slate-950">{pokemon.displayName}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">{formatWeightFromHectograms(pokemon.weight)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pokemon.types.map((type, index) => (
                    <Badge key={type} tone={typeToneByIndex[index % typeToneByIndex.length]}>
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <Button className="mt-4 w-full" variant="secondary" size="sm" onClick={() => onOpenDetail(pokemon)}>
              Ver detalle
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}

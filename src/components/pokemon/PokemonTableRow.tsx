'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { PokemonListItem } from '@/features/pokemon/types/pokemon.types';
import { formatPokemonId, formatWeightFromHectograms } from '@/features/pokemon/utils/pokemonFormatters';

interface PokemonTableRowProps {
  pokemon: PokemonListItem;
  onOpenDetail: (pokemon: PokemonListItem) => void;
}

const typeToneByIndex = ['blue', 'emerald', 'violet', 'amber', 'rose', 'cyan'] as const;

export function PokemonTableRow({ pokemon, onOpenDetail }: PokemonTableRowProps) {
  return (
    <tr className="group border-b border-slate-100 transition hover:bg-slate-50/80">
      <td className="px-5 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onDoubleClick={() => onOpenDetail(pokemon)}
            className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-white shadow-inner ring-1 ring-slate-200 transition group-hover:scale-105"
            aria-label={`Abrir detalle de ${pokemon.displayName} con doble clic`}
            title="Doble clic para abrir detalle"
          >
            <Image src={pokemon.imageUrl} alt={`Imagen de ${pokemon.displayName}`} width={72} height={72} className="object-contain p-1" unoptimized={pokemon.imageUrl.endsWith('.svg')} />
          </button>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{formatPokemonId(pokemon.id)}</p>
            <p className="text-base font-black text-slate-950">{pokemon.displayName}</p>
            <p className="text-xs text-slate-500">Doble clic en la imagen para ver detalle</p>
          </div>
        </div>
      </td>
      <td className="hidden px-5 py-4 md:table-cell">
        <div className="flex flex-wrap gap-2">
          {pokemon.types.map((type, index) => (
            <Badge key={type} tone={typeToneByIndex[index % typeToneByIndex.length]}>
              {type}
            </Badge>
          ))}
        </div>
      </td>
      <td className="hidden px-5 py-4 text-sm font-semibold text-slate-600 lg:table-cell">{formatWeightFromHectograms(pokemon.weight)}</td>
      <td className="px-5 py-4 text-right">
        <Button variant="secondary" size="sm" onClick={() => onOpenDetail(pokemon)}>
          Ver detalle
        </Button>
      </td>
    </tr>
  );
}

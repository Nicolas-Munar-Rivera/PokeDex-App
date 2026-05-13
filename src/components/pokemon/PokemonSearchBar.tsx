'use client';

import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PokemonSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  isSearching?: boolean;
}

export function PokemonSearchBar({ value, onChange, isSearching = false }: PokemonSearchBarProps) {
  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nombre exacto, por ejemplo: pikachu"
        className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-24 text-sm font-medium text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60"
        aria-label="Buscar Pokémon por nombre"
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
        {isSearching ? <span className="hidden text-xs font-semibold text-slate-400 sm:inline">Buscando...</span> : null}
        {value ? (
          <Button variant="ghost" size="sm" className="h-8 w-8 px-0" onClick={() => onChange('')} aria-label="Limpiar búsqueda">
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

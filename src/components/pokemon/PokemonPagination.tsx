'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PokemonPaginationProps {
  offset: number;
  limit: number;
  total: number;
  isLoading?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function PokemonPagination({ offset, limit, total, isLoading = false, onPrevious, onNext }: PokemonPaginationProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const from = total === 0 ? 0 : offset + 1;
  const to = Math.min(offset + limit, total);

  return (
    <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="text-sm font-medium text-slate-500">
        Mostrando <span className="font-bold text-slate-900">{from}</span> - <span className="font-bold text-slate-900">{to}</span> de <span className="font-bold text-slate-900">{total}</span> Pokémon · Página {currentPage} de {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onPrevious} disabled={offset === 0 || isLoading}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Anterior
        </Button>
        <Button variant="primary" size="sm" onClick={onNext} disabled={offset + limit >= total || isLoading}>
          Siguiente
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

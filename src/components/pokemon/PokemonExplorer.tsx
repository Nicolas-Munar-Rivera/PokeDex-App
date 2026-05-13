'use client';

import { RefreshCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppFooter } from '@/components/layout/AppFooter';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Spinner } from '@/components/ui/Spinner';
import { API_CONFIG } from '@/config/api.config';
import { useDebouncedValue } from '@/features/pokemon/hooks/useDebouncedValue';
import { usePokemonByName } from '@/features/pokemon/hooks/usePokemonByName';
import { usePokemonPage } from '@/features/pokemon/hooks/usePokemonPage';
import type { PokemonListItem } from '@/features/pokemon/types/pokemon.types';
import { normalizePokemonSearch } from '@/features/pokemon/utils/pokemonFormatters';
import { PokemonDetailModal } from './PokemonDetailModal';
import { PokemonPagination } from './PokemonPagination';
import { PokemonSearchBar } from './PokemonSearchBar';
import { PokemonTable } from './PokemonTable';

export function PokemonExplorer() {
  const [offset, setOffset] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonListItem | null>(null);

  const limit = API_CONFIG.DEFAULT_PAGE_LIMIT;
  const debouncedSearchText = useDebouncedValue(searchText, 450);
  const normalizedSearch = normalizePokemonSearch(debouncedSearchText);
  const isSearchMode = normalizedSearch.length > 0;

  const pageQuery = usePokemonPage(offset, limit);
  const searchQuery = usePokemonByName(normalizedSearch);

  const visibleItems = useMemo(() => {
    if (isSearchMode) {
      return searchQuery.data ? [searchQuery.data] : [];
    }

    return pageQuery.data?.items ?? [];
  }, [isSearchMode, pageQuery.data?.items, searchQuery.data]);

  const isLoading = isSearchMode ? searchQuery.isFetching : pageQuery.isFetching;
  const hasError = isSearchMode ? searchQuery.isError : pageQuery.isError;
  const isNotFoundSearch = isSearchMode && searchQuery.isError;

  function handleNextPage() {
    setOffset((currentOffset) => currentOffset + limit);
  }

  function handlePreviousPage() {
    setOffset((currentOffset) => Math.max(0, currentOffset - limit));
  }

  function handleSearchChange(value: string) {
    setSearchText(value);
    setOffset(0);
  }

  function handleRetry() {
    if (isSearchMode) {
      void searchQuery.refetch();
      return;
    }

    void pageQuery.refetch();
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <header className="mb-5">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">
            PokeDex Technical Challenge
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Explorador Pokémon
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Consulta Pokémon por página, busca por nombre exacto y revisa detalles de tipos, peso, habilidades y efectos.
          </p>
        </header>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 bg-white/80 p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1">
                <PokemonSearchBar value={searchText} onChange={handleSearchChange} isSearching={isSearchMode && searchQuery.isFetching} />
              </div>

              <Button variant="secondary" size="sm" onClick={handleRetry} disabled={isLoading}>
                <RefreshCcw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
                Actualizar
              </Button>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            {isLoading && visibleItems.length === 0 ? <Spinner label="Cargando Pokémon desde PokéAPI" /> : null}

            {hasError && !isNotFoundSearch ? (
              <ErrorState description="No fue posible cargar la información de PokéAPI. Verifica tu conexión e intenta nuevamente." onRetry={handleRetry} />
            ) : null}

            {isNotFoundSearch ? (
              <EmptyState title="Pokémon no encontrado" description={`No encontramos un Pokémon con el nombre “${normalizedSearch}”. Revisa la escritura o limpia el filtro para volver al listado.`} />
            ) : null}

            {!hasError && !isLoading && visibleItems.length === 0 ? (
              <EmptyState title="Sin resultados" description="No hay Pokémon disponibles para mostrar en este momento." />
            ) : null}

            {visibleItems.length > 0 ? <PokemonTable items={visibleItems} onOpenDetail={setSelectedPokemon} /> : null}
          </div>

          {!isSearchMode && pageQuery.data ? (
            <PokemonPagination
              offset={offset}
              limit={limit}
              total={pageQuery.data.count}
              isLoading={pageQuery.isFetching}
              onPrevious={handlePreviousPage}
              onNext={handleNextPage}
            />
          ) : null}
        </Card>

        <AppFooter />
      </section>

      <PokemonDetailModal pokemon={selectedPokemon} isOpen={Boolean(selectedPokemon)} onClose={() => setSelectedPokemon(null)} />
    </main>
  );
}

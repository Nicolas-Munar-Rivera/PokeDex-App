import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getPokemonPage } from '../services/pokemonApi';

export function usePokemonPage(offset: number, limit: number) {
  return useQuery({
    queryKey: ['pokemon-page', offset, limit],
    queryFn: () => getPokemonPage(offset, limit),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });
}

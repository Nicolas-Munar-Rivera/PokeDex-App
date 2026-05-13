import { useQuery } from '@tanstack/react-query';
import { getPokemonByName } from '../services/pokemonApi';
import { normalizePokemonSearch } from '../utils/pokemonFormatters';

export function usePokemonByName(name: string) {
  const normalizedName = normalizePokemonSearch(name);

  return useQuery({
    queryKey: ['pokemon-by-name', normalizedName],
    queryFn: () => getPokemonByName(normalizedName),
    enabled: normalizedName.length > 0,
    retry: false,
    staleTime: 1000 * 60 * 10,
  });
}

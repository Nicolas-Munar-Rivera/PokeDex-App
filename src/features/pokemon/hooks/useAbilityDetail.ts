import { useQuery } from '@tanstack/react-query';
import { getAbilityEffectByUrl } from '../services/pokemonApi';

export function useAbilityDetail(abilityUrl: string | null) {
  return useQuery({
    queryKey: ['ability-effect', abilityUrl],
    queryFn: () => getAbilityEffectByUrl(abilityUrl as string),
    enabled: Boolean(abilityUrl),
    retry: false,
    staleTime: 1000 * 60 * 30,
  });
}

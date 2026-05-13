import { API_CONFIG } from '@/config/api.config';
import { mapAbilityDetailToEffect, mapPokemonDetailToListItem } from '../utils/pokemonMappers';
import type {
  AbilityDetailApiResponse,
  AbilityEffect,
  PokemonDetailApiResponse,
  PokemonListApiResponse,
  PokemonListItem,
  PokemonPage,
} from '../types/pokemon.types';

class PokemonApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = 'PokemonApiError';
  }
}

async function requestJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new PokemonApiError('No se encontró información para la búsqueda solicitada.', response.status);
    }

    throw new PokemonApiError('No fue posible consultar PokéAPI. Intenta nuevamente.', response.status);
  }

  return response.json() as Promise<T>;
}

export async function getPokemonDetailByUrl(url: string): Promise<PokemonListItem> {
  const pokemon = await requestJson<PokemonDetailApiResponse>(url);
  return mapPokemonDetailToListItem(pokemon);
}

export async function getPokemonPage(offset: number, limit: number): Promise<PokemonPage> {
  const url = `${API_CONFIG.POKEAPI_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`;
  const list = await requestJson<PokemonListApiResponse>(url);

  const items = await Promise.all(list.results.map((pokemon) => getPokemonDetailByUrl(pokemon.url)));

  return {
    count: list.count,
    next: list.next,
    previous: list.previous,
    items,
  };
}

export async function getPokemonByName(name: string): Promise<PokemonListItem> {
  const url = `${API_CONFIG.POKEAPI_BASE_URL}/pokemon/${encodeURIComponent(name)}`;
  const pokemon = await requestJson<PokemonDetailApiResponse>(url);
  return mapPokemonDetailToListItem(pokemon);
}

export async function getAbilityEffectByUrl(url: string): Promise<AbilityEffect> {
  const ability = await requestJson<AbilityDetailApiResponse>(url);
  return mapAbilityDetailToEffect(ability);
}

export { PokemonApiError };

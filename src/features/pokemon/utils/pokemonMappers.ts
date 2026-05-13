import type {
  AbilityDetailApiResponse,
  AbilityEffect,
  AbilityEffectEntryApiResponse,
  AbilityFlavorTextEntryApiResponse,
  PokemonDetailApiResponse,
  PokemonListItem,
} from '../types/pokemon.types';
import { formatPokemonName } from './pokemonFormatters';

const FALLBACK_IMAGE = '/pokemon-fallback.svg';

export function mapPokemonDetailToListItem(pokemon: PokemonDetailApiResponse): PokemonListItem {
  const officialArtwork = pokemon.sprites.other?.['official-artwork']?.front_default;
  const homeArtwork = pokemon.sprites.other?.home?.front_default;
  const frontSprite = pokemon.sprites.front_default;

  return {
    id: pokemon.id,
    name: pokemon.name,
    displayName: formatPokemonName(pokemon.name),
    imageUrl: officialArtwork ?? homeArtwork ?? frontSprite ?? FALLBACK_IMAGE,
    types: pokemon.types.map((entry) => entry.type.name),
    weight: pokemon.weight,
    height: pokemon.height,
    abilities: pokemon.abilities.map((entry) => ({
      name: entry.ability.name,
      displayName: formatPokemonName(entry.ability.name),
      url: entry.ability.url,
      isHidden: entry.is_hidden,
    })),
  };
}

function findPreferredEffectEntry(entries: AbilityEffectEntryApiResponse[]): AbilityEffectEntryApiResponse | undefined {
  return entries.find((entry) => entry.language.name === 'es') ?? entries.find((entry) => entry.language.name === 'en') ?? entries[0];
}

function findPreferredFlavorText(entries: AbilityFlavorTextEntryApiResponse[]): AbilityFlavorTextEntryApiResponse | undefined {
  return entries.find((entry) => entry.language.name === 'es') ?? entries.find((entry) => entry.language.name === 'en') ?? entries[0];
}

export function mapAbilityDetailToEffect(ability: AbilityDetailApiResponse): AbilityEffect {
  const effectEntry = findPreferredEffectEntry(ability.effect_entries);
  const flavorEntry = findPreferredFlavorText(ability.flavor_text_entries);
  const fallbackText = flavorEntry?.flavor_text?.replaceAll('\n', ' ').replaceAll('\f', ' ').trim();

  return {
    abilityName: ability.name,
    displayName: formatPokemonName(ability.name),
    language: effectEntry?.language.name ?? flavorEntry?.language.name ?? 'unknown',
    effect: effectEntry?.effect ?? fallbackText ?? 'No hay información disponible para esta habilidad.',
    shortEffect: effectEntry?.short_effect ?? fallbackText ?? 'Sin resumen disponible.',
  };
}

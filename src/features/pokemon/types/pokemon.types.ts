export interface NamedApiResource {
  name: string;
  url: string;
}

export interface PokemonListApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
}

export interface PokemonTypeSlotApiResponse {
  slot: number;
  type: NamedApiResource;
}

export interface PokemonAbilitySlotApiResponse {
  is_hidden: boolean;
  slot: number;
  ability: NamedApiResource;
}

export interface PokemonSpritesApiResponse {
  front_default: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
    };
    home?: {
      front_default: string | null;
    };
  };
}

export interface PokemonDetailApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  order: number;
  sprites: PokemonSpritesApiResponse;
  types: PokemonTypeSlotApiResponse[];
  abilities: PokemonAbilitySlotApiResponse[];
}

export interface AbilityEffectEntryApiResponse {
  effect: string;
  short_effect: string;
  language: NamedApiResource;
}

export interface AbilityFlavorTextEntryApiResponse {
  flavor_text: string;
  language: NamedApiResource;
}

export interface AbilityDetailApiResponse {
  id: number;
  name: string;
  effect_entries: AbilityEffectEntryApiResponse[];
  flavor_text_entries: AbilityFlavorTextEntryApiResponse[];
}

export interface PokemonAbility {
  name: string;
  displayName: string;
  url: string;
  isHidden: boolean;
}

export interface PokemonListItem {
  id: number;
  name: string;
  displayName: string;
  imageUrl: string;
  types: string[];
  weight: number;
  height: number;
  abilities: PokemonAbility[];
}

export interface PokemonPage {
  count: number;
  next: string | null;
  previous: string | null;
  items: PokemonListItem[];
}

export interface AbilityEffect {
  abilityName: string;
  displayName: string;
  language: string;
  effect: string;
  shortEffect: string;
}

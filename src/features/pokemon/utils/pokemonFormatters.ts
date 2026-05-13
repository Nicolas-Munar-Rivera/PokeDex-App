export function formatPokemonName(value: string): string {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function normalizePokemonSearch(value: string): string {
  return value.trim().toLowerCase();
}

export function formatWeightFromHectograms(weight: number): string {
  const kilograms = weight / 10;
  return `${kilograms.toLocaleString('es-CO', { maximumFractionDigits: 1 })} kg`;
}

export function formatHeightFromDecimeters(height: number): string {
  const meters = height / 10;
  return `${meters.toLocaleString('es-CO', { maximumFractionDigits: 1 })} m`;
}

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(4, '0')}`;
}

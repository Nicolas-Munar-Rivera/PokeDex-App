# PokeDex App

Esta aplicación frontend fu desarrollada como prueba técnica usando **Next.js App Router*, **React**, **TypeScript**, **Tailwind CSS** y **TanStack React Query** para consumir la API pública de PokéAPI.

La solución muestra una tabla inicial con 10 Pokémon, permite paginación real con `offset` y `limit`, búsqueda por nombre, detalle por doble clic en la imagen y consulta de efectos de habilidades.

## Tecnologías usadas

- **Next.js**: framework React con App Router, layout raíz y estructura escalable.
- **React**: construcción de componentes e interactividad.
- **TypeScript**: tipado  de respuestas, modelos y props.
- **Tailwind CSS**: estilos responsive y sistema visual basado en utilidades.
- **TanStack React Query**: consumo de API, caché, loading/error states y reutilización de consultas.
- **PokéAPI**: API pública usada como fuente de datos (POKEMONES)


## Arquitectura de carpetas

```txt
src/
  app/
    layout.tsx
    page.tsx
    providers.tsx
    globals.css

  components/
    ui/
      Badge.tsx
      Button.tsx
      Card.tsx
      EmptyState.tsx
      ErrorState.tsx
      Modal.tsx
      Spinner.tsx
    layout/
      AppFotter.tsx

    pokemon/
      PokemonExplorer.tsx
      PokemonSearchBar.tsx
      PokemonTable.tsx
      PokemonTableRow.tsx
      PokemonPagination.tsx
      PokemonDetailModal.tsx
      PokemonAbilityEffect.tsx

  features/
    pokemon/
      hooks/
        usePokemonPage.ts
        usePokemonByName.ts
        useAbilityDetail.ts
        useDebouncedValue.ts

      services/
        pokemonApi.ts

      types/
        pokemon.types.ts

      utils/
        pokemonMappers.ts
        pokemonFormatters.ts

  config/
    api.config.ts
```

## Requisitos previos

- Node.js 20 o superior recomendado.
- npm 10 o superior recomendado.

El proyecto fue validado con:

```bash
node v22.16.0
npm 10.9.2
```

## Instalación

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

URL de comprobacon.

```txt
http://localhost:3000
```

## Compilación para producción

```bash
npm run build
```

## Ejecución en modo producción

Después del build:

```bash
npm run start
```

## Validación de TypeScript

```bash
npm run type-check
```

## Repositorio y despliegue

- **Repositorio:** https://github.com/Nicolas-Munar-Rivera/PokeDex-App.git
- **Deploy:** https://poke-dex-app-orcin.vercel.app/
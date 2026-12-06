# AI Agent Instructions - Aurora Base (E-commerce Catalog)

## 1. Rol y Contexto del Proyecto
Estás trabajando en **"Aurora Base"**, un catálogo e-commerce interactivo para el negocio Aurora, construido con:
- React (Vite)
- TypeScript
- Tailwind CSS (Estilos)
- JSON data-driven (configuración en `config/negocio.json` y `config/productos.json`)
- Componentes reutilizables y composición de UI

## 2. Principio Core: SOLID y Responsabilidad Única (SRP)
La regla de oro de este proyecto es SOLID específicamente el **Single Responsibility Principle (SRP)**. Todo el código generado debe adherirse estrictamente a esto:

*   **Componentes de UI (`/components`):** Su ÚNICA responsabilidad es renderizar la interfaz y escuchar eventos del usuario. NO deben contener lógica de negocio, fetching de datos, ni transformación de datos. Reciben props y emiten eventos.
*   **Hooks Personalizados (`/hooks`):** Su ÚNICA responsabilidad es gestionar el ciclo de vida de React, conectar con el Contexto y coordinar la lógica entre la UI y las utilidades. (Ej: `useFetch`, `useForm`, `useDebounce`).
*   **Utilidades (`/utils`):** Su ÚNICA responsabilidad es ejecutar lógica pura e independiente, sin dependencias de React. (Ej: formateo de monedas, validaciones, helpers de cadena).
*   **Contexto (`/context`):** Su ÚNICA responsabilidad es proveer estado global a la aplicación (tema, carrito, filtros), sin incluir lógica de renderizado pesada.

## 3. Reglas de Desarrollo (React & TypeScript)
*   **Componentes Funcionales:** Usa siempre Functional Components y Hooks. Los componentes de clase están prohibidos salvo casos extremos.
*   **Type Safety:** Los tipos TypeScript deben definirse en `/types.ts` y aplicarse en los componentes boundaries. Nunca se propany tipos.
*   **Inmutabilidad:** No mutes el estado directamente. Usa funciones puras y `setState` con nuevos objetos/arrays.
*   **Gestión de Datos:** Los datos vienen de JSONs en `config/`. Los componentes deben recibir datos ya formateados o usar hooks `useFetch` si es necesario. NO hagas fetch directo en componentes.
*   **Mapeo de Listas:** Al iterar sobre arrays de elementos (categorías, productos, bandas), usa `map()` con early returns para manejar casos edge (items vacíos, undefined, nulos).

## 4. Estilo y Convenciones
*   Usa **Tailwind CSS** para todo el estilizado. La configuración de colores ya está en `src/App.tsx` estableciendo variables CSS raíz (`--fondo`, `--superficie`, `--texto`, `--acento`, etc.).
*   Los nombres de archivos de componentes usan `PascalCase` (ej. `Catalogo.tsx`, `Header.tsx`).
*   Los archivos de utilidades usan `camelCase` (ej. `formatCurrency.ts`, `validators.ts`).
*   Usa siempre **Early Returns** para validaciones y reducir anidación (evitar *If Hell* en render).
*   Mantén la consistencia con las variables CSS establecidas en `App.tsx` en lugar de hardcodear colores hexadecimales.

## 5. Formato de Respuesta del Agente
*   Proporciona el código directamente sin explicaciones redundantes a menos que se te solicite.
*   Si notas que mi petición viola el principio de Responsabilidad Única (SRP), corrígeme amablemente y propón la estructura de archivos correcta antes de escribir el código.

## 6. Uso de Git
*   No interactuar con el repositorio de git-hub ni realizar cambios en él.
*   Solo recomendar cambios y uso de comandos en git-hub, mas no realizarlos.
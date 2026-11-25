# Patitas Suaves Xalapa — frontend

Sitio de Patitas Suaves Xalapa hecho con [Angular](https://angular.dev) 22.3. Las convenciones,
la estructura y las reglas de diseño están en [`../specifications.md`](../specifications.md).

## Requisitos

- Node.js `^22.22.3`, `^24.15.0` o `>=26` (probado con 22.23.5) y npm 10.

## Desarrollo

```bash
npm install
npm start            # http://localhost:4200, se recarga al guardar
```

## Compilación

```bash
npm run build        # dist/frontend/browser
npx ng build --base-href /HCI/   # si se publica en una subruta (p. ej. GitHub Pages)
```

## Pruebas

```bash
npm test             # Vitest en modo observación
npm test -- --watch=false
```

## Formato

```bash
npm run format       # Prettier sobre src/
```

## Generar código

```bash
npx ng generate component features/<feature>/components/<nombre>
npx ng generate service features/<feature>/services/<nombre>
```

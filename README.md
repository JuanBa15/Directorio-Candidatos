# Directorio de candidatos

Estructura inicial del ejercicio técnico con React, Vite, TypeScript y Express.

## Requisitos

Node.js 20.19 o superior y npm.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El frontend se abre en http://localhost:5173 y la API escucha en http://localhost:3001.

Para iniciar cada servicio por separado:

```bash
npm run dev -w backend
npm run dev -w frontend
```

## Compilación

```bash
npm run build
```

## Decisiones técnicas

- React y Vite facilitan el desarrollo de una sola pantalla.
- TypeScript aporta tipado estático a ambos servicios.
- Express permite implementar las rutas REST solicitadas.
- npm workspaces permite instalar las dependencias desde la raíz.
- CORS habilita la comunicación local entre frontend y backend.

La API ofrece GET y POST en /candidates. Los datos se guardan en memoria y se reinician al detener el servidor. La interfaz carga la lista y la actualiza después de agregar un candidato.


## Pruebas

`ash
npm run test -w backend
``n
Las pruebas comprueban la lista inicial, la validación, los errores de JSON y tamaño, y el registro de candidatos.


## Validación y disponibilidad

El frontend y la API validan nombres de hasta 50 caracteres con letras Unicode y espacios. Se admiten tildes y se eliminan espacios al inicio y al final. La API responde 400 ante entradas inválidas.

La lista permitida rechaza caracteres habituales en cargas de inyección SQL. Actualmente no se ejecuta SQL. Si se incorpora una base de datos, se deben usar consultas parametrizadas y evitar concatenar entradas del usuario.

Si la API no responde o devuelve un error 5xx, la interfaz muestra «El sistema no se encuentra disponible ahora» y permite reintentar.

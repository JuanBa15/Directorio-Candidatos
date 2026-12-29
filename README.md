# Directorio de candidatos

MVP del ejercicio técnico con React, Vite, TypeScript y Express. Los candidatos se almacenan en memoria y se reinician al detener la API.

## Requisitos

Node.js 24 LTS y npm.

## Instalación
Desde la carpeta principal que engloba el backend y frontend:

    npm install

## Desarrollo
Desde la carpeta principal que engloba el backend y frontend:

    npm run dev

Frontend en http://localhost:5173 y API en http://localhost:3001.

Para ejecutar los servicios por separado, usa `npm run dev -w backend` y `npm run dev -w frontend` en terminales distintas.

## Compilación y pruebas

    npm run build
    npm run test -w backend

Las pruebas incluyen la API y la validación de respuestas del frontend.

## Decisiones técnicas

- React y Vite permiten desarrollar una sola pantalla.
- TypeScript aporta tipado estático.
- Express expone GET y POST en /candidates.
- npm workspaces instala las dependencias desde la raíz.
- CORS permite la comunicación local entre servicios.

## Validación y disponibilidad

El paquete compartido `@directorio/validation` contiene la regla usada por React y Express. Ambos servicios validan nombres de hasta 50 caracteres con letras Unicode y espacios. Se admiten tildes y se eliminan espacios al inicio y al final.

Actualmente no se ejecuta SQL. Si se incorpora una base de datos, se deben usar consultas parametrizadas y evitar concatenar entradas del usuario.

Si la API no responde o devuelve un error 5xx, la interfaz muestra un mensaje de indisponibilidad y permite reintentar.

## Sugerencia para PowerShell en Windows

Si PowerShell bloquea npm.ps1 al ejecutar npm run dev, puedes consultar las políticas vigentes.

    Get-ExecutionPolicy -List

Si tu equipo lo permite, puedes habilitar scripts locales para tu usuario.

    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

Esta política permite scripts locales sin firmar y exige firmas para scripts descargados de Internet. Si una política de la organización prevalece, consulta al administrador.

Después puedes ejecutar

    npm run dev

También puedes usar npm.cmd sin cambiar la política.

    npm.cmd run dev

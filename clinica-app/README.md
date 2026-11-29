# Levantar API desde VScode

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

$env:MONGODB_URI = "mongodb://localhost:27017/"
.\.venv\Scripts\python.exe migrations\001_init_clinica.py
.\.venv\Scripts\python.exe application.py

# Levantar proyecto React

cd C:\REPOS\P.1eva.Andres\clinica-app

npm run dev

## Calendario y citas por día

El calendario muestra el número de citas activas por día. Al seleccionar un día se
abren sus citas automáticamente. Para consultar otra fecha, selecciónala y pulsa
«Buscar». La aplicación necesita la API levantada y una sesión iniciada.

## ERROR WINDOWS DEFENDER BLOQUEA DEPENDENCIAS de vite (Rolldown)

Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install --save-dev vite@6.4.1 @vitejs/plugin-react@4.7.0

npm run build
npm run dev

Remove-Item -Force package-lock.json
npm install --save-dev vite@6.4.1 @vitejs/plugin-react@4.7.0
npm run build
npm run dev

### Actualizar Vite desde powerShell

cd C:\REPOS\P.1eva.Andres\clinica-app

npm install --save-dev vite@^6.1.0 @vitejs/plugin-react@^4.3.4
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

npm run build
npm run dev

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

🛒 Grocify App

Aplicación móvil full-stack construida con Expo (React Native) para gestionar listas de compras, controlar precios unitarios, calcular gastos acumulados y sincronizar datos en la nube.

🛠️ Stack Tecnológico

• Móvil & UI: Expo (React Native), Expo Router, TypeScript, NativeWind.
• Estado & Auth: Zustand, Clerk (Autenticación).
• Backend & DB: Expo API Routes, Drizzle ORM, PostgreSQL (Neon).
• Monitoreo: Sentry.

⚠️ Requisito previo: Development Build

Debido a la integración nativa de Clerk y Sentry, este proyecto no funciona en Expo Go. Para ejecutarlo correctamente debes generar una aplicación de desarrollo (Development Build):
bash
npx expo prebuild
# Y luego compilar en tu dispositivo o emulador:
pnpm android
# o
pnpm ios

# Opción B: Compilar en la nube con EAS Build (sin instalar Android Studio / Xcode)
pnpm dlx eas-cli login
pnpm dlx eas-cli build --profile development --platform android


🚀 Instalación y Uso

1. Instala las dependencias con pnpm:bash
pnpm install

2. Configura tus variables de entorno:
Copia .env.example a .env y completa tus credenciales (DATABASE_URL, EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY, SENTRY_AUTH_TOKEN).

3. Sincroniza la base de datos en Neon:bash
pnpm drizzle-kit push


4. Inicia el servidor de desarrollo:bash
pnpm start --dev-client


| Listado | Agregar | Creacion | Agregado exitoso |
| :---: | :---: | :---: | :---: |
| <img src="./assets/images/1-Grocify.jpg" width="200"> | <img src="./assets/images/2-Grocify.jpg" width="200"> | <img src="./assets/images/3-Grocify.jpg" width="200"> | <img src="./assets/images/4-Grocify.jpg" width="200"> |



💡 Origen y Mejoras Propias

Basado en la arquitectura inicial de Grocify App (freeCodeCamp), ampliado con funcionalidades propias de extremo a extremo:

• Control de precios Full-Stack: Nuevo campo price desde el esquema de Drizzle y API Routes hasta el store de Zustand.

• Edición en línea y totales: Edición rápida de precios al tocar la tarjeta, subtotales (precio × cantidad) y cálculo automático del total comprado.

• Rediseño visual: Paleta personalizada de alto contraste (azul pizarra y naranja) adaptada a modo claro y oscuro.


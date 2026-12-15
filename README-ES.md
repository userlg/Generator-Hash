# Generator-Hash: generador de hashes BCrypt

[English](README.md) · **Español**

Un **generador de hashes bcrypt** gratuito y de código abierto que funciona por completo en tu navegador. Escribe una contraseña, obtén su hash bcrypt, cópialo con un clic, guarda una lista local y expórtala a PDF. Sin servidor y sin registro.

**[Pruébalo en vivo → userlg.github.io/Generator-Hash](https://userlg.github.io/Generator-Hash/)**

![Vue.js](https://img.shields.io/badge/vue_3-35495e?style=flat-square&logo=vuedotjs&logoColor=4FC08D)
![TypeScript](https://img.shields.io/badge/typescript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwind_css-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/pinia-ffd859?style=flat-square&logo=pinia&logoColor=black)
![Vitest](https://img.shields.io/badge/vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-cba6f7?style=flat-square)

![Generator-Hash en escritorio: el formulario a la izquierda y la lista de hashes guardados a la derecha](docs/screenshots/desktop.png)

## Funciones

- **bcrypt en el navegador.** Los hashes se crean con [`bcrypt-ts`](https://github.com/Mister-Hope/bcrypt-ts) (factor de coste 10). La contraseña no sale de tu equipo y nunca se guarda.
- **Copiar con un clic.** Copia el último hash o cualquiera de la lista; el botón confirma cuando termina.
- **Historial local.** Cada hash se guarda con una etiqueta y la fecha en tu navegador (`localStorage`, con Pinia Persisted State). El más reciente primero; puedes borrar uno o todos.
- **Exportar a PDF.** Descarga la lista en PDF, con un nombre opcional en el informe.
- **Cualquier pantalla.** Pensado para móvil (375 px), tablet y escritorio.
- **Accesible.** Se usa con teclado y foco visible, controles con etiqueta, avisos para lectores de pantalla y respeto a «reducir movimiento».

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Generator-Hash en un móvil" width="300" />
</p>

## ¿Qué es bcrypt?

bcrypt es una función de hash para contraseñas, lenta a propósito y con sal incluida, para que un hash robado sea difícil de romper. Un hash bcrypt tiene esta forma: `$2a$10$...`. `2a` es la versión, `10` el factor de coste y el resto guarda la sal y el hash. Sirve para crear usuarios de prueba, sembrar bases de datos o ver cómo es la salida de bcrypt.

> Consejo: para contraseñas reales de producción, genera el hash en tu servidor con una librería mantenida. Esta herramienta está pensada para desarrollo, pruebas y aprendizaje.

## Tecnologías

- [Vue 3](https://vuejs.org/) con Composition API y `<script setup>`
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/) + `pinia-plugin-persistedstate`
- [Tailwind CSS](https://tailwindcss.com/) con la paleta [Catppuccin Mocha](https://catppuccin.com/)
- Iconos [Lucide](https://lucide.dev/)
- [`pdf-lib`](https://pdf-lib.js.org/) y `downloadjs` para el PDF
- [Vitest](https://vitest.dev/) + [Vue Test Utils](https://test-utils.vuejs.org/)

## Cómo empezar

Necesitas Node.js (LTS actual) y [Yarn](https://yarnpkg.com/).

```bash
git clone https://github.com/userlg/Generator-Hash.git
cd Generator-Hash
yarn install
yarn dev
```

Abre la URL que muestra Vite (por defecto <http://localhost:5173/Generator-Hash/>).

## Comandos

| Comando         | Qué hace                                             |
| --------------- | ---------------------------------------------------- |
| `yarn dev`      | Arranca el servidor de desarrollo                    |
| `yarn build`    | Comprueba tipos con `vue-tsc` y compila en `dist`    |
| `yarn preview`  | Sirve la versión de producción en local              |
| `yarn test`     | Ejecuta los tests de Vitest                          |
| `yarn coverage` | Ejecuta los tests con cobertura                      |
| `yarn deploy`   | Publica `dist` en la rama `gh-pages`                 |

## Estructura

```
src/
├── assets/          # Imagen usada en el PDF
├── components/
│   ├── layout/      # TheHeader, TheFooter
│   ├── ui/          # BaseButton, BaseInput, CopyButton
│   ├── PasswordForm.vue   # Formulario y último resultado
│   ├── PasswordTable.vue  # Hashes guardados, PDF, borrar todo
│   └── UserDashboard.vue  # Maquetación de la página
├── composables/     # usePDFGenerator
├── interfaces/      # Tipo Password
├── security/        # Envoltorio de bcrypt
├── stores/          # Store de Pinia (persistente)
├── App.vue
└── main.ts
tests/               # Tests unitarios y de componentes con Vitest
```

## Contribuir

Issues y pull requests son bienvenidos. Haz un fork, crea una rama, ejecuta `yarn test` y abre un PR.

## Licencia

[MIT](LICENSE) © Luis Güipe ([userlg](https://github.com/userlg)) · [userlg.github.io](https://userlg.github.io/)

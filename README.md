# 🎬 Nodo Cine — Frontend

Este es el frontend de **Nodo Cine**, una app web armada con **React + Vite** para navegar y gestionar un catálogo de películas. Desde acá podés buscar y filtrar pelis, crear perfiles (con modo infantil **ATP** y lista de favoritos propia) y administrar tanto el catálogo como los usuarios según el rol que tengas asignado.

---

## ✨ Qué incluye la app

- **Autenticación y Roles (RBAC):**
  - Registro e inicio de sesión con validaciones manejadas con `react-hook-form`, decodificación de tokens con `jwt-decode` y persistencia de sesión mediante **JWT**.
  - Control de acceso por roles y permisos (`admin`, `editor`, `user`) aplicado tanto en las rutas protegidas (`PrivateRoute`) como en las acciones visibles de la UI.
- **Catálogo de Películas:**
  - Listado completo, vista de detalle, buscador por título y filtro por 10 géneros estandarizados.
  - Alta, edición y eliminación de películas (habilitado solo para los roles con permiso).
  - Sincronización del catálogo contra la API de **TMDB** con modal de confirmación antes de ejecutarla.
- **Perfiles y Mi Lista:**
  - Creación, selección y borrado de perfiles dentro de una misma cuenta.
  - Soporte para perfiles infantiles (**ATP**) y favoritos independientes (**Mi Lista**) por perfil, accesibles desde un panel lateral deslizable (`ListPanel`).
- **Administración de Usuarios (`/users`):**
  - Panel exclusivo para `admin` para ver usuarios, editar datos, cambiar roles y eliminar cuentas (con protección para evitar borrarse o sacarse permisos a uno mismo).
- **UI/UX:**
  - Modo **Claro / Oscuro** persistente con `ThemeContext`.
  - Diseño **100% responsive** (desde 375px en adelante, alternando entre cards en móvil y tablas en desktop).
  - Alertas con `react-toastify` y un modal reutilizable (`ConfirmModal`) para confirmar acciones destructivas.

---

## 🛠️ Stack técnico

- **React** + **Vite**
- **React Router** (enrutamiento y rutas protegidas)
- **Tailwind CSS** (estilos y tema claro/oscuro)
- **React Hook Form** (manejo y validación de formularios)
- **Axios** (instancia centralizada para consumir la API REST)
- **jwt-decode** (lectura del payload del JWT en el cliente)
- **React Toastify** (notificaciones toast)

---

## 📁 Estructura del proyecto

El código de la aplicación React vive dentro de la carpeta `tp/`:

```text
tp/
└── src/
    ├── components/
    │   ├── constants/      # Constantes compartidas (genres.js, heroImages.js)
    │   ├── layout/         # Navbar y Footer
    │   ├── routes/         # AppRouter y PrivateRoute
    │   ├── ui/             # Componentes reutilizables (ConfirmModal, ListPanel)
    │   └── views/          # Vistas (LandingPage, MovieList, MovieDetail, MovieCreate, MovieEdit, Profiles, UsersAdmin, Login, Register, Nosotros)
    ├── context/            # Estado global con Context API (AuthContext, ProfileContext, ThemeContext)
    ├── hooks/              # Custom hooks (useLocalStorage, useToggle)
    ├── services/           # Capa de servicios con Axios (axiosInstance, authApi, moviesApi, profilesApi, usersApi)
    └── utils/              # Helpers de permisos (permissions.js)
```

---

## ⚙️ Variables de entorno

Creá un archivo `.env` dentro de la carpeta `tp/` (podés tomar `.env.example` como base) y configurá la URL de la API del backend:

```env
VITE_API_URL=http://localhost:3001/api
```

> Para producción, apuntá `VITE_API_URL` a la URL del backend desplegado en Render (por ejemplo: `https://tu-backend.onrender.com/api`).

---

## 🚀 Cómo levantarlo en local

1. **Clonar el repositorio y entrar a la carpeta de la app:**
   ```bash
   git clone https://github.com/sergitula/modulo4-sprint6-fontend.git
   cd modulo4-sprint6-fontend/tp
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Correr el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Por defecto queda levantado en `http://localhost:5173`.


---

## 🔐 Roles y permisos

| Rol | Qué puede hacer en la app |
| :--- | :--- |
| **`user`** | Navegar el catálogo, gestionar sus perfiles y armar su propia lista de favoritos (**Mi Lista**). |
| **`editor`** | Todo lo de `user`, más crear y editar películas del catálogo. |
| **`admin`** | Acceso completo: borrar películas, sincronizar el catálogo con **TMDB** y administrar usuarios y roles desde `/users`. |

---

## 🌐 Enlaces del proyecto

- **Frontend (Producción):** `https://modulo4-sprint6-front-nodocine-sergio.netlify.app/` 
- **Backend (API en Render):** `https://modulo4-sprint6-backend.onrender.com` 
- **Repositorio Backend:** [modulo4-sprint6-backend](https://github.com/sergitula/modulo4-sprint6-backend)

---

## 📄 Créditos

Proyecto desarrollado para **Nodo Cine** utilizando información de películas provista por [TMDB](https://www.themoviedb.org/).

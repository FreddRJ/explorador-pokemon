# Explorador Pokémon - React + Axios

## Descripción
Esta aplicación web en React permite consultar y explorar información sobre Pokémon consumiendo la API pública [PokeAPI](https://pokeapi.co/). Muestra una lista inicial de 10 Pokémon y permite seleccionar cualquiera de ellos para visualizar su información detallada (Nombre, Imagen, Número de Pokédex, Tipos, Altura, Peso y Habilidad principal) en tiempo real y sin recargar la página.

---

## Tecnologías Utilizadas
*   **React 18** (Componentes Funcionales y Hooks).
*   **Axios** (Librería de peticiones HTTP con cliente centralizado).
*   **Vite** (Entorno de desarrollo local).
*   **JavaScript (ES6+)**.

---

## Estructura del Proyecto
```text
src/
├── components/
│   ├── PokemonList.jsx   # Consulta la lista de 10 Pokémon
│   ├── PokemonCard.jsx   # Tarjeta individual con evento onClick
│   └── PokemonDetail.jsx # Muestra los detalles del Pokémon seleccionado
├── services/
│   └── pokemonApi.js     # Instancia centralizada de Axios (baseURL)
├── App.jsx               # Componente padre que administra el estado
└── main.jsx
```
---

## Instrucciones de Ejecución Local
1. Clonar o descomprimir el proyecto.
2. Abrir una terminal en la raíz del proyecto e instalar las dependencias:
```bash
npm install
```
3. Iniciar el servidor de desarrollo local:
```bash
npm run dev
```
4. Abrir la dirección en la terminal (http://localhost:5173).

---

## Uso de Hooks y Axios
* `useState`: Utilizado en `App.jsx` para almacenar el nombre del Pokémon seleccionado, y en los componentes hijos para manejar la lista, los detalles y los estados de carga y error.
* `useEffect`:
    * En `PokemonList.jsx`: Ejecuta una consulta inicial con arreglo vacío `[]` para traer los 10 primeros registros.
    * En `PokemonDetail.jsx`: Escucha cambios en la prop `pokemonName` (`[pokemonName]`) para disparar una petición a `/pokemon/{nombre}` cada vez que cambia la selección.

---


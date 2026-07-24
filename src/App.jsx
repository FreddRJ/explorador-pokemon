import React, { useState } from "react";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

/**
 * COMPONENTE PRINCIPAL: App
 * Responsabilidad: Administrar el estado del Pokémon seleccionado y conectar la lista con el detalle.
 */
export default function App() {
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#2a75bb", margin: "0 0 8px 0" }}>
          ⚡ Explorador Pokémon
        </h1>
        <p style={{ color: "#666", margin: 0 }}>
          Taller Práctico - Consumo de PokeAPI con Axios y React
        </p>
      </header>

      {/* Layout en 2 columnas para escritorio y adaptativo para móvil */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          alignItems: "start",
        }}
      >
        {/* Columna Izquierda: Lista de 10 Pokémon */}
        <PokemonList
          alSeleccionarPokemon={setPokemonSeleccionado}
          pokemonSeleccionadoNombre={pokemonSeleccionado}
        />

        {/* Columna Derecha: Detalle del Pokémon Seleccionado */}
        <PokemonDetail pokemonName={pokemonSeleccionado} />
      </div>
    </div>
  );
}

import React, { useState } from "react";
import PokemonList from "./components/PokemonList";

/**
 * COMPONENTE PRINCIPAL: App
 * Administra el estado del Pokémon seleccionado y coordina componentes.
 */
export default function App() {
  // Estado para el Pokémon seleccionado (almacena su nombre)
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
          Actividad - PokeAPI con Axios y React
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
        {/* Componente que consulta y renderiza la lista */}
        <PokemonList
          alSeleccionarPokemon={setPokemonSeleccionado}
          pokemonSeleccionadoNombre={pokemonSeleccionado}
        />

        {/* Notificación temporal de selección para comprobación */}
        {pokemonSeleccionado ? (
          <p
            style={{
              background: "#e3f2fd",
              padding: "10px 15px",
              borderRadius: "6px",
              color: "#0d47a1",
            }}
          >
            📌 Pokémon seleccionado en el estado de App:{" "}
            <strong>{pokemonSeleccionado}</strong>
          </p>
        ) : (
          <p style={{ color: "#888", italic: "true" }}>
            Haz clic en un Pokémon para ver la magia de los props...
          </p>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

/**
 * COMPONENTE PRINCIPAL: App
 * Responsabilidad: Administrar el estado del Pokémon seleccionado, integrar buscador y coordinar componentes.
 */
export default function App() {
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);
  const [busquedaInput, setBusquedaInput] = useState("");

  // Manejador para la búsqueda manual por nombre
  const manejarBusqueda = (e) => {
    e.preventDefault();
    if (busquedaInput.trim() !== "") {
      setPokemonSeleccionado(busquedaInput.trim().toLowerCase());
      setBusquedaInput(""); // Limpiamos el input
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "25px" }}>
        <h1 style={{ color: "#2a75bb", margin: "0 0 8px 0" }}>
          ⚡ Explorador Pokémon
        </h1>
        <p style={{ color: "#666", margin: 0 }}>
          Taller Práctico - Consumo de PokeAPI con Axios y React
        </p>
      </header>

      {/* 🔍 BUSCADOR OPCIONAL (Punto 16 de la consigna) */}
      <form
        onSubmit={manejarBusqueda}
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Escribe el nombre de un Pokémon (ej: pikachu)..."
          value={busquedaInput}
          onChange={(e) => setBusquedaInput(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "100%",
            maxWidth: "350px",
            fontSize: "0.95rem",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#2a75bb",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Buscar
        </button>
      </form>

      {/* Layout en 2 columnas */}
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

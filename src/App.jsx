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
      setBusquedaInput("");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #051923 0%, #003554 50%, #006494 100%)",
        color: "#fff",
        padding: "30px 20px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <header style={{ textAlign: "center", marginBottom: "25px" }}>
          <h1
            style={{
              color: "#00f2fe",
              margin: "0 0 8px 0",
              textShadow: "0 0 10px rgba(0,242,254,0.3)",
            }}
          >
            ⚡ Explorador Pokémon
          </h1>
          <p style={{ color: "#b3c5d7", margin: 0 }}>
            Actividad - PokeAPI con Axios
          </p>
        </header>

        {/* Buscador Opcional */}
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
            placeholder="Buscar por nombre..."
            value={busquedaInput}
            onChange={(e) => setBusquedaInput(e.target.value)}
            style={{
              padding: "10px 16px",
              borderRadius: "25px",
              border: "1px solid rgba(255,255,255,0.2)",
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "#fff",
              fontSize: "0.95rem",
              outline: "none",
              width: "100%",
              maxWidth: "300px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              borderRadius: "25px",
              border: "none",
              backgroundColor: "#00f2fe",
              color: "#051923",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Buscar
          </button>
        </form>

        {/* LAYOUT VERTICAL: 1. Detalle Arriba | 2. Lista Abajo */}
        <div style={{ display: "flex", flexDirection: "column", gap: "35px" }}>
          {/* Seccion Detalle */}
          <section>
            <PokemonDetail pokemonName={pokemonSeleccionado} />
          </section>

          {/* Seccion Lista */}
          <section
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.2)",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <PokemonList
              alSeleccionarPokemon={setPokemonSeleccionado}
              pokemonSeleccionadoNombre={pokemonSeleccionado}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

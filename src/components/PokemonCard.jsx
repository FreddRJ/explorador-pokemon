import React from "react";

/**
 * Componente: Tarjeta Básica de Pokémon
 * Muestra el nombre de cada Pokémon y permite seleccionarlo mediante onClick.
 */
export default function PokemonCard({
  pokemon,
  alSeleccionar,
  estaSeleccionado,
}) {
  return (
    <div
      onClick={() => alSeleccionar(pokemon.name)}
      style={{
        padding: "12px 16px",
        borderRadius: "8px",
        border: estaSeleccionado ? "2px solid #ffcb05" : "1px solid #e0e0e0",
        backgroundColor: estaSeleccionado ? "#fffde7" : "#ffffff",
        cursor: "pointer",
        textAlign: "center",
        textTransform: "capitalize",
        fontWeight: "bold",
        color: "#2a75bb",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        transition: "all 0.2s ease",
        userSelect: "none",
      }}
      onMouseEnter={(e) => {
        if (!estaSeleccionado)
          e.currentTarget.style.backgroundColor = "#f5f5f5";
      }}
      onMouseLeave={(e) => {
        if (!estaSeleccionado)
          e.currentTarget.style.backgroundColor = "#ffffff";
      }}
    >
      {pokemon.name}
    </div>
  );
}

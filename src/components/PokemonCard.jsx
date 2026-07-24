import React from "react";

/**
 * Componente: Tarjeta con Foto y Nombre
 */
export default function PokemonCard({
  pokemon,
  alSeleccionar,
  estaSeleccionado,
}) {
  // Extrae la ID del Pokémon desde su URL (https://pokeapi.co/api/v2/pokemon/1/)
  const pokemonId = pokemon.url.split("/").filter(Boolean).pop();
  const pokemonImagen = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

  return (
    <div
      onClick={() => alSeleccionar(pokemon.name)}
      style={{
        padding: "12px",
        borderRadius: "12px",
        border: estaSeleccionado
          ? "2px solid #00f2fe"
          : "1px solid rgba(255, 255, 255, 0.1)",
        backgroundColor: estaSeleccionado
          ? "rgba(0, 242, 254, 0.15)"
          : "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(10px)",
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.25s ease",
        boxShadow: estaSeleccionado
          ? "0 0 15px rgba(0, 242, 254, 0.3)"
          : "0 4px 6px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={pokemonImagen}
        alt={pokemon.name}
        style={{
          width: "70px",
          height: "70px",
          objectFit: "contain",
          marginBottom: "8px",
        }}
      />
      <p
        style={{
          margin: 0,
          textTransform: "capitalize",
          fontWeight: "bold",
          color: estaSeleccionado ? "#00f2fe" : "#e0e0e0",
          fontSize: "0.9rem",
        }}
      >
        {pokemon.name}
      </p>
    </div>
  );
}

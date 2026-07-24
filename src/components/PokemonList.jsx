import React, { useState, useEffect } from "react";
import pokemonApi from "../services/pokemonApi";
import PokemonCard from "./PokemonCard";

/**
 * Componente: Lista de Pokémon
 * Consulta los 10 primeros Pokémon usando Axios y renderiza sus tarjetas.
 */
export default function PokemonList({
  alSeleccionarPokemon,
  pokemonSeleccionadoNombre,
}) {
  // Estados requeridos
  const [listaPokemon, setListaPokemon] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Requerimiento: useEffect ejecuta una sola vez para consultar la lista inicial
  useEffect(() => {
    const obtenerLista = async () => {
      try {
        setCargando(true);
        setError(null);

        // Petición GET usando Axios con la baseURL centralizada
        const respuesta = await pokemonApi.get("/pokemon?limit=10");

        // Guarda los resultados en el estado
        setListaPokemon(respuesta.data.results);
      } catch (err) {
        console.error("Error al obtener la lista de Pokémon:", err);
        setError("No fue posible obtener la información.");
      } finally {
        setCargando(false);
      }
    };

    obtenerLista();
  }, []); // [] = Solo se ejecuta una vez al montar

  // Manejo de estado de Carga
  if (cargando) {
    return (
      <p style={{ color: "#3b5ba7", fontWeight: "bold" }}>
        Cargando Pokémon...
      </p>
    );
  }

  // Manejo de estado de Error
  if (error) {
    return <p style={{ color: "#d32f2f", fontWeight: "bold" }}>⚠️ {error}</p>;
  }

  return (
    <div>
      <h3 style={{ color: "#00f2fe", marginBottom: "16px", fontSize: '1.1rem' }}>
        Selecciona un Pokémon:
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
          gap: "12px",
        }}
      >
        {listaPokemon.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            pokemon={pokemon}
            alSeleccionar={alSeleccionarPokemon}
            estaSeleccionado={pokemonSeleccionadoNombre === pokemon.name}
          />
        ))}
      </div>
    </div>
  );
}

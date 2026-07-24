import React, { useState, useEffect } from "react";
import pokemonApi from "../services/pokemonApi";

/**
 * Componente: Detalle del Pokémon Seleccionado
 * Recibe la prop 'pokemonName', ejecutar una petición GET en Axios
 * cada vez que cambia, y presentar la información técnica requerida.
 */
export default function PokemonDetail({ pokemonName }) {
  // Estados requeridos
  const [detalle, setDetalle] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Requerimiento: useEffect con la prop 'pokemonName' en la lista de dependencias
  useEffect(() => {
    // Si aún no se ha seleccionado ningún Pokémon, no realiza ninguna consulta
    if (!pokemonName) return;

    const obtenerDetalle = async () => {
      try {
        setCargando(true);
        setError(null);

        // Petición GET al endpoint /pokemon/{nombre} usando Axios
        const respuesta = await pokemonApi.get(`/pokemon/${pokemonName}`);

        // Guarda los datos completos del Pokémon en el estado
        setDetalle(respuesta.data);
      } catch (err) {
        console.error("Error al obtener el detalle:", err);
        setError("No fue posible obtener la información.");
      } finally {
        setCargando(false);
      }
    };

    obtenerDetalle();
  }, [pokemonName]); // Re-ejecuta el efecto automáticamente cada vez que cambia 'pokemonName'

  // Si no hay un Pokémon seleccionado en el estado de App
  if (!pokemonName) {
    return (
      <div
        style={{
          padding: "30px",
          textAlign: "center",
          border: "2px dashed #ccc",
          borderRadius: "12px",
          color: "#777",
          backgroundColor: "#fafafa",
        }}
      >
        👈 Selecciona un Pokémon de la lista para ver su detalle aquí.
      </div>
    );
  }

  // Estado de Carga
  if (cargando) {
    return (
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          color: "#2a75bb",
          fontWeight: "bold",
        }}
      >
        🔄 Cargando detalle...
      </div>
    );
  }

  // Estado de Error
  if (error) {
    return (
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          color: "#d32f2f",
          fontWeight: "bold",
        }}
      >
        ⚠️ {error}
      </div>
    );
  }

  if (!detalle) return null;

  // Extrae únicamente la información solicitada
  const { id, name, sprites, types, height, weight, abilities } = detalle;
  const imagen =
    sprites.other?.["official-artwork"]?.front_default || sprites.front_default;
  const unaHabilidad = abilities[0]?.ability?.name || "Ninguna";

  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "16px",
        padding: "24px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        maxWidth: "400px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      {/* 1. Número de Pokédex y Nombre */}
      <span style={{ fontSize: "0.9rem", color: "#888", fontWeight: "bold" }}>
        #{String(id).padStart(3, "0")}
      </span>
      <h2
        style={{
          textTransform: "capitalize",
          color: "#2a75bb",
          margin: "4px 0 16px 0",
        }}
      >
        {name}
      </h2>

      {/* 2. Imagen */}
      <img
        src={imagen}
        alt={name}
        style={{
          width: "180px",
          height: "180px",
          objectFit: "contain",
          margin: "0 auto 16px auto",
        }}
      />

      {/* 3. Tipo o Tipos */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "20px",
        }}
      >
        {types.map((t) => (
          <span
            key={t.type.name}
            style={{
              padding: "4px 12px",
              borderRadius: "20px",
              backgroundColor: "#ffcb05",
              color: "#2a75bb",
              fontWeight: "bold",
              fontSize: "0.85rem",
              textTransform: "capitalize",
            }}
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <hr
        style={{
          border: "0",
          height: "1px",
          background: "#eee",
          margin: "16px 0",
        }}
      />

      {/* 4. Altura, Peso y Una Habilidad */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
          textAlign: "left",
          fontSize: "0.95rem",
        }}
      >
        <p style={{ margin: 0, color: "#555" }}>
          <strong>Altura:</strong> {height / 10} m
        </p>
        <p style={{ margin: 0, color: "#555" }}>
          <strong>Peso:</strong> {weight / 10} kg
        </p>
        <p
          style={{
            margin: 0,
            color: "#555",
            gridColumn: "span 2",
            textTransform: "capitalize",
          }}
        >
          <strong>Habilidad principal:</strong> {unaHabilidad}
        </p>
      </div>
    </div>
  );
}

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
        setError("Pokémon no encontrado");
      } finally {
        setCargando(false);
      }
    };

    obtenerDetalle();
  }, [pokemonName]);

  // Si no hay un Pokémon seleccionado en el estado de App
  if (!pokemonName) {
    return (
      <div
        style={{
          padding: "30px",
          textAlign: "center",
          border: "2px dashed rgba(0, 242, 254, 0.4)",
          borderRadius: "16px",
          color: "#e0e0e0",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          fontSize: "1rem",
          fontWeight: "500",
        }}
      >
        👆 Selecciona un Pokémon de la lista inferior para ver su detalle aquí.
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
          color: "#00f2fe",
          fontWeight: "bold",
        }}
      >
        🔄 Buscando Pokémon...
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
          color: "#ff5252",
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

  return (
    <div
      style={{
        border: "1px solid rgba(255, 255, 255, 0.15)",
        borderRadius: "20px",
        padding: "24px",
        backgroundColor: "rgba(18, 28, 38, 0.85)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        maxWidth: "450px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <span
        style={{ fontSize: "0.85rem", color: "#4facfe", fontWeight: "bold" }}
      >
        #{String(id).padStart(3, "0")}
      </span>
      <h2
        style={{
          textTransform: "capitalize",
          color: "#fff",
          margin: "4px 0 12px 0",
        }}
      >
        {name}
      </h2>

      {/* 2. Imagen */}
      <img
        src={imagen}
        alt={name}
        style={{
          width: "160px",
          height: "160px",
          objectFit: "contain",
          margin: "0 auto 12px auto",
        }}
      />

      {/* 3. Tipo o Tipos */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        {types.map((t) => (
          <span
            key={t.type.name}
            style={{
              padding: "4px 14px",
              borderRadius: "20px",
              backgroundColor: "#00f2fe",
              color: "#0f2027",
              fontWeight: "bold",
              fontSize: "0.8rem",
              textTransform: "capitalize",
            }}
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          textAlign: "left",
          color: "#ccc",
          fontSize: "0.9rem",
        }}
      >
        <p style={{ margin: 0 }}>
          <strong>Altura:</strong> {height / 10} m
        </p>
        <p style={{ margin: 0 }}>
          <strong>Peso:</strong> {weight / 10} kg
        </p>
        <p
          style={{
            margin: 0,
            gridColumn: "span 2",
            textTransform: "capitalize",
          }}
        >
          <strong>Habilidad:</strong> {abilities[0]?.ability?.name}
        </p>
      </div>
    </div>
  );
}

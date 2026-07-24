import axios from "axios";

/**
 * Instancia centralizada de Axios para PokeAPI
 * Define la baseURL y configuraciones globales para las peticiones.
 */
const pokemonApi = axios.create({
  baseURL: "https://pokeapi.co/api/v2/",
});

export default pokemonApi;

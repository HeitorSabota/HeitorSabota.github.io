export const MAX_ID = 1025;

export async function fetchPokemons(limit = 20, offset = 0) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error("Erro ao buscar lista");
  return res.json();
}

export async function fetchPokemon(idOrName) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${idOrName}`);
  if (!res.ok) throw new Error("Não encontrado");
  return res.json();
}

export async function fetchSpecies(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  return res.ok ? res.json() : null;
}

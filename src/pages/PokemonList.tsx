import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Pokemon, PokemonListResponse } from '../types';

interface PokemonWithSprite extends Pokemon {
  id: number;
  sprite: string;
}

function PokemonList() {
  const [pokemon, setPokemon] = useState<PokemonWithSprite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50&offset=0');
      if (!res.ok) throw new Error('Failed to fetch pokemon');

      const data: PokemonListResponse = await res.json();

      const pokemonWithImages = await Promise.all(
        data.results.map(async (p) => {
          const detailRes = await fetch(p.url);
          const detail = await detailRes.json();
          return {
            name: p.name,
            url: p.url,
            id: detail.id,
            sprite: detail.sprites.front_default
          };
        })
      );

      setPokemon(pokemonWithImages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>Error: {error}</p>
        <button onClick={loadPokemon}>Retry</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Pokedex</h1>
      <div className="pokemon-grid">
        {pokemon.map((p) => (
          <Link to={`/pokemon/${p.name}`} key={p.name} className="pokemon-card">
            <img src={p.sprite} alt={p.name} loading="lazy" />
            <p>{p.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PokemonList;
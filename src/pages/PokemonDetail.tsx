import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { PokemonDetail as PokemonDetailType } from '../types';

function PokemonDetail() {
  const { name } = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getPokemonDetail = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!res.ok) throw new Error('Failed to fetch pokemon details');

        const data: PokemonDetailType = await res.json();
        setPokemon(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    if (name) {
      getPokemonDetail();
    }
  }, [name]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!pokemon) return <div>No pokemon found</div>;

  const hp = pokemon.stats.find(s => s.stat.name === 'hp');
  const attack = pokemon.stats.find(s => s.stat.name === 'attack');
  const defense = pokemon.stats.find(s => s.stat.name === 'defense');

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to list
      </Link>
      <div className="detail-card">
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        <h1>{pokemon.name}</h1>
        <p>#{pokemon.id}</p>

        <div className="info-section">
          <p>
            <strong>Height:</strong> {pokemon.height / 10}m
          </p>
          <p>
            <strong>Weight:</strong> {pokemon.weight / 10}kg
          </p>
        </div>

        <div className="info-section">
          <strong>Types:</strong>
          <div className="badges">
            {pokemon.types.map(t => (
              <span key={t.type.name} className="badge type">
                {t.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <strong>Abilities:</strong>
          <div className="badges">
            {pokemon.abilities.map(a => (
              <span key={a.ability.name} className="badge ability">
                {a.ability.name}
              </span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <strong>Stats:</strong>
          <ul className="stats">
            <li>HP: {hp?.base_stat}</li>
            <li>Attack: {attack?.base_stat}</li>
            <li>Defense: {defense?.base_stat}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetail;

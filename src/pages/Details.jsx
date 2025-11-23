import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPokemon, fetchSpecies } from "../utils/api";
import Loader from "../components/Loader";
import StatsChart from "../components/StatsChart";

export default function Details(){
  const { id } = useParams();
  const [poke, setPoke] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    Promise.all([fetchPokemon(id), fetchSpecies(id)])
      .then(([p, s])=>{ setPoke(p); setSpecies(s); })
      .catch(()=>{})
      .finally(()=>setLoading(false))
  },[id]);

  if(loading) return <Loader />
  if(!poke) return <div className="p-6">Não encontrado</div>

  return (
    <div className="container">
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">← Voltar</Link>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <img src={ poke.sprites?.other?.['official-artwork']?.front_default || poke.sprites.front_default } className="w-48 mx-auto" alt={poke.name} />
          <h1 className="text-3xl font-bold capitalize mt-4">{poke.name} <span className="text-sm text-gray-500">#{poke.id}</span></h1>
          <div className="flex gap-2 justify-center mt-3">
            {poke.types.map(t=> <span key={t.type.name} className="px-3 py-1 rounded bg-gray-100">{t.type.name}</span>)}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-2">Status</h2>
          <StatsChart stats={poke.stats} />

          <div className="mt-6">
            <p><strong>Altura:</strong> {poke.height}</p>
            <p><strong>Peso:</strong> {poke.weight}</p>
            {species && <p className="mt-2 text-sm text-gray-600">Gênero: {species.gender_rate === -1 ? 'N/A' : species.gender_rate}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

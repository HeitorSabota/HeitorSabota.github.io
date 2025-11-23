import { useEffect, useState } from "react";
import { fetchPokemons } from "../utils/api";
import PokemonCard from "../components/PokemonCard";
import Loader from "../components/Loader";
import SkeletonCard from "../components/SkeletonCard";

const GENERATIONS = [
  { id: 1, name: "Kanto (1-151)", start:1, end:151 },
  { id: 2, name: "Johto (152-251)", start:152, end:251 },
  { id: 3, name: "Hoenn (252-386)", start:252, end:386 },
  { id: 4, name: "Sinnoh (387-493)", start:387, end:493 },
  { id: 5, name: "Unova (494-649)", start:494, end:649 },
  { id: 6, name: "Kalos/Alola (650-809)", start:650, end:809 },
  { id: 7, name: "Galar (810-905)", start:810, end:905 },
  { id: 8, name: "Paldea (906-1025)", start:906, end:1025 }
];

export default function Home(){
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 20;
  const [query, setQuery] = useState('');
  const [gen, setGen] = useState(GENERATIONS[0]);

  // ✅ useEffect corrigido (não retorna Promise)
  useEffect(() => {
    async function load() {
      await loadPage(page, gen);
    }
    load();
  }, [page, gen]);

  async function loadPage(pageIndex, genSel){
    setLoading(true);
    try{
      const offset = genSel.start - 1 + pageIndex * PAGE_SIZE;
      const remaining = genSel.end - genSel.start + 1;
      const limit = Math.min(PAGE_SIZE, remaining - pageIndex * PAGE_SIZE);

      const data = await fetchPokemons(limit, offset);

      // detalhes concorrentes
      const details = await Promise.all(
        data.results.map(r =>
          fetch(r.url)
            .then(rr => rr.json())
            .catch(() => null)
        )
      );

      setList(details.filter(Boolean));
    } catch(e){
      console.error(e);
    } finally{
      setLoading(false);
    }
  }

  function next(){ setPage(p => p + 1); }
  function prev(){ setPage(p => Math.max(0, p - 1)); }

  return (
    <div className="container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Pokédex</h2>
          <p className="text-sm text-gray-500">Geração: <strong>{gen.name}</strong></p>
        </div>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar por nome ou ID"
            className="p-2 border rounded"
          />
        </div>
      </div>

      <div className="mb-4 flex gap-2 flex-wrap">
        {GENERATIONS.map(g => (
          <button
            key={g.id}
            onClick={() => { setGen(g); setPage(0); }}
            className={`px-3 py-2 rounded ${
              g.id === gen.id ? 'bg-indigo-600 text-white' : 'bg-gray-100'
            }`}
          >
            {g.id}
          </button>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : list
              .filter(p => {
                if (!query) return true;
                const q = query.toLowerCase();
                return (
                  (p.name && p.name.includes(q)) ||
                  (String(p.id) === q)
                );
              })
              .map(p => <PokemonCard key={p.id} poke={p} />)
        }
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex gap-2">
          <button onClick={prev} className="px-3 py-2 bg-gray-200 rounded">Anterior</button>
          <button onClick={next} className="px-3 py-2 bg-gray-200 rounded">Próxima</button>
        </div>
        <div className="text-sm text-gray-600">Página {page + 1}</div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

function typeClass(types){
  if(!types || types.length===0) return "type-default";
  return `type-${types[0]}`;
}

export default function PokemonCard({poke}){
  const id = poke.id || (poke.url && poke.url.split("/")[6]) || 0;
  const types = poke.types?.map(t=>t.type?.name) || poke.types || [];
  const image = poke.image || poke.sprites?.other?.["official-artwork"]?.front_default || poke.sprites?.front_default;
  return (
    <Link to={`/pokemon/${id}`} className="block">
      <div className={`card-hover bg-white p-4 rounded-lg shadow flex flex-col items-center text-center`}>
        <div className={`${typeClass(types)} rounded-md w-28 h-28 flex items-center justify-center overflow-hidden`}>
          {image ? <img src={image} alt={poke.name} className="w-20 h-20 object-contain"/> : <div className="text-sm text-gray-500">No image</div>}
        </div>
        <h3 className="capitalize font-semibold mt-3">{poke.name}</h3>
        <div className="text-xs text-gray-500 mt-1">#{id}</div>
        <div className="flex gap-2 mt-2">
          {types.map(t=> <span key={t} className="px-2 py-1 text-xs bg-gray-100 rounded">{t}</span>)}
        </div>
      </div>
    </Link>
  )
}

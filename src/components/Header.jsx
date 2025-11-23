import React from 'react';
import clsx from 'clsx';

export default function Header({ dark, setDark }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold">Pokédex Pro</h1>
        <p className="text-sm text-gray-500">Busque, filtre por geração e veja detalhes.</p>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => { setDark(d => !d); }} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">
          Toggle Dark
        </button>
      </div>
    </header>
  )
}

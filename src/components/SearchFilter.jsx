import React from "react";
import { Search, Filter } from "lucide-react";

export default function SearchFilter() {
  return (
    <div className="mb-6 flex space-x-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text"
          placeholder="Buscar documentos..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
        <Filter size={20} />
        <span>Filtros</span>
      </button>
    </div>
  );
}

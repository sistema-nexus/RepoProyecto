import React from "react";
import { FileText, Lock, Share2, Hash, Download } from "lucide-react";

export default function DocumentList({ documents = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Mis Documentos</h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        {documents.map((doc) => (
          <div key={doc.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div className="bg-blue-100 rounded-lg p-3">
                  <FileText className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{doc.name}</h3>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                    <span>{doc.size}</span>
                    <span>•</span>
                    <span>{doc.date}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Hash size={14} />
                      <code className="text-xs font-mono">{doc.hash}</code>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    {doc.encrypted && (
                      <span className="flex items-center space-x-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                        <Lock size={12} />
                        <span>Cifrado</span>
                      </span>
                    )}
                    {doc.shared && (
                      <span className="flex items-center space-x-1 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        <Share2 size={12} />
                        <span>Compartido</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Descargar"
                >
                  <Download size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

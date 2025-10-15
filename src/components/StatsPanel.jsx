import React from "react";
import { FileText, Lock, Share2 } from "lucide-react";

export default function StatsPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Total Documentos</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">100</p>
          </div>
          <FileText className="w-12 h-12 text-blue-600" />
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Documentos Cifrados</

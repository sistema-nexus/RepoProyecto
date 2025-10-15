import React from "react";
import Header from "./Header";
import DocumentList from "./DocumentList";
import SearchFilter from "./SearchFilter";
import StatsPanel from "./StatsPanel";
import UploadDialog from "./UploadDialog";
import ShareDialog from "./ShareDialog";

export default function Dashboard({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsPanel />
        <SearchFilter />
        <DocumentList />
      </div>
      <UploadDialog />
      <ShareDialog />
    </div>
  );
}

import React from 'react';
import TopNavbar from './components/layout/TopNavbar';
import Sidebar from './components/layout/Sidebar';
import KnowledgeBasePage from './pages/KnowledgeBasePage';

function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      <TopNavbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <KnowledgeBasePage />
      </div>
    </div>
  );
}

export default App;

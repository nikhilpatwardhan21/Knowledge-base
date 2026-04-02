import React, { useState } from 'react';
import ArticleCard from '../components/ui/ArticleCard';
import Pagination from '../components/ui/Pagination';
import CreateNewModal from '../components/ui/CreateNewModal';
import { SearchIcon, PlusIcon, EmptyIcon } from '../assets/icons';

const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy";

const initialArticles = [
  { id: 1, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
  { id: 2, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
  { id: 3, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
  { id: 4, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
  { id: 5, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
  { id: 6, title: 'Test', description: LOREM, createdOn: '14/07/2025' },
];

const KnowledgeBasePage = () => {
  const [articles, setArticles] = useState(initialArticles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (newArticle) => {
    setArticles((prev) => [...prev, { ...newArticle, id: Date.now() }]);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Page Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Knowledge Base</h1>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 w-52 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition">
            <SearchIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
          </div>

          {/* Create New Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Create New
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <EmptyIcon className="w-16 h-16" />
            <p className="text-sm text-gray-400">No Knowledge Bases Found</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filtered.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <Pagination
        total={filtered.length}
        rowsPerPage={10}
        currentPage={1}
        totalPages={Math.ceil(filtered.length / 10) || 1}
      />

      {/* Modal */}
      {isModalOpen && (
        <CreateNewModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default KnowledgeBasePage;

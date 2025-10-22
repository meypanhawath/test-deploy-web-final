import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import StyleSidebar from '../../components/editor/StyleSidebar';
import PreviewArea from '../../components/editor/PreviewArea';
import ContentSidebar from '../../components/editor/ContentSidebar';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const PortfolioEditor = () => {
  const { isLoading, portfolioData, error, loadPortfolioData } = usePortfolio();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Error Loading Portfolio</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={loadPortfolioData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No Portfolio Data Found
          </h2>
          <p className="text-gray-600 mb-4">
            Please check your connection or try refreshing the page.
          </p>
          <button
            onClick={loadPortfolioData}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main content area */}
      <div className="flex flex-1">
        {/* Preview Area - 3 parts */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto bg-gray-100 p-6 pt-10">
            <PreviewArea />
          </div>
        </div>

        {/* Content Sidebar - 1 part */}
        <div className="w-1/4 border-l border-gray-200 bg-white overflow-y-auto pt-10">
          <ContentSidebar />
        </div>
      </div>
    </div>
  );
};

export default PortfolioEditor;
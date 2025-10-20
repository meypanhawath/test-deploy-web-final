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
    <div className="flex h-screen pt-16 bg-gray-50">
      {/* Left Sidebar - Style Controls */}
      <div className="w-80 border-r border-gray-200 bg-white overflow-y-auto">
        <StyleSidebar />
      </div>

      {/* Center - Portfolio Preview */}
      <div className="flex-1 overflow-y-auto bg-gray-100 p-6">
        <PreviewArea />
      </div>

      {/* Right Sidebar - Content Management */}
      <div className="w-96 border-l border-gray-200 bg-white overflow-y-auto">
        <ContentSidebar />
      </div>
    </div>
  );
};

export default PortfolioEditor;
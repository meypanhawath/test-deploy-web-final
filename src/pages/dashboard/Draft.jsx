import React from "react";

const draftProjects = [
  {
    id: "draft1",
    name: "Hey, I'm Ratana.",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://marketplace.canva.com/EAFwckKNjDE/2/0/1600w/canva-black-white-grayscale-portfolio-presentation-vzScEqAI__M.jpg",
  },
  {
    id: "draft2",
    name: "Subscribe Now to Our Newsletter",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "draft3",
    name: "BLOCK CHAIN TECHNOLOGY",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
  },
];

const Draft = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Draft</h1>
          <p className="text-gray-500 text-sm">Unpublished site</p>
        </div>
        <div className="space-y-4">
          {draftProjects.map((project) => (
            <div
              key={project.id}
              className="flex items-start gap-4 bg-white rounded-lg shadow-sm border border-gray-200 p-4"
            >
              <img
                src={project.thumbnail}
                alt="Site Preview"
                className="w-48 h-28 object-cover rounded-lg border border-gray-200 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-base text-gray-900 mb-1">
                  {project.name}
                </div>
                <div className="text-gray-600 text-sm mb-1 truncate">
                  {project.project_url}
                </div>
                <div className="text-gray-500 text-xs mb-3">
                  Website trial expires on{" "}
                  <span className="font-medium">Sep 3, 2025</span>
                </div>
                <div className="flex gap-3">
                  <button className="bg-white border border-purple-600 text-purple-600 px-5 py-1.5 rounded-md font-medium text-sm hover:bg-purple-50 transition-colors">
                    EDIT
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Pagination */}
        <div className="flex justify-center items-center mt-8 gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
            &lt;
          </button>
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-900 text-white text-sm font-medium">
            1
          </span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Draft;
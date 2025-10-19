const EditorCanvas = ({ sections, formData, setFormData, styleData }) => {
  return (
    <div
      className="bg-white rounded-2xl shadow-md p-6 min-h-[80vh]"
      style={{ fontFamily: styleData.font }}
    >
      {sections.map((section) => (
        <div
          key={section}
          className="p-4 mb-4 rounded-lg border border-gray-200 hover:shadow-sm transition"
          style={{ borderColor: styleData.secondary }}
        >
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: styleData.primary }}
          >
            {section}
          </h3>
          <textarea
            value={formData[section]}
            onChange={(e) =>
              setFormData({ ...formData, [section]: e.target.value })
            }
            placeholder={`Enter your ${section} content...`}
            className="w-full p-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            rows={3}
            style={{ fontFamily: styleData.font }}
          />
        </div>
      ))}
    </div>
  );
};

export default EditorCanvas;

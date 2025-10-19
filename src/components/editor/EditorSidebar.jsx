import { useState } from "react";

const COLORS = [
  "#6B36D0", // primary
  "#D0A236", // secondary
  "#3B82F6",
  "#F59E0B",
  "#10B981",
];

const FONTS = ["Inter", "Poppins", "Roboto", "Merriweather", "Montserrat"];

const EditorSidebar = ({ sections, setSections, styleData, setStyleData }) => {
  const [primary, setPrimary] = useState(styleData.primary);
  const [secondary, setSecondary] = useState(styleData.secondary);
  const [font, setFont] = useState(styleData.font);

  const handlePrimaryChange = (color) => {
    setPrimary(color);
    setStyleData({ ...styleData, primary: color });
  };

  const handleSecondaryChange = (color) => {
    setSecondary(color);
    setStyleData({ ...styleData, secondary: color });
  };

  const handleFontChange = (e) => {
    setFont(e.target.value);
    setStyleData({ ...styleData, font: e.target.value });
  };

  return (
    <div className="flex flex-col w-full p-4">
      <h2 className="font-semibold text-gray-700 mb-4">Sections</h2>
      <ul className="space-y-2 mb-6">
        {sections.map((section) => (
          <li
            key={section}
            className="px-3 py-2 rounded-lg hover:bg-gray-100 cursor-move text-sm text-gray-700 flex justify-between items-center border border-transparent hover:border-gray-200"
          >
            {section}
            <span className="text-gray-400 text-xs">↕</span>
          </li>
        ))}
      </ul>

      <div className="mb-4">
        <h3 className="font-medium text-gray-600 mb-2">Primary Color</h3>
        <div className="flex gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`w-6 h-6 rounded-full border-2 ${
                c === primary ? "border-gray-800" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
              onClick={() => handlePrimaryChange(c)}
            />
          ))}
        </div>
        <input
          type="text"
          value={primary}
          onChange={(e) => handlePrimaryChange(e.target.value)}
          className="mt-2 w-full border px-2 py-1 rounded"
          placeholder="#hex"
        />
      </div>

      <div className="mb-4">
        <h3 className="font-medium text-gray-600 mb-2">Secondary Color</h3>
        <div className="flex gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`w-6 h-6 rounded-full border-2 ${
                c === secondary ? "border-gray-800" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
              onClick={() => handleSecondaryChange(c)}
            />
          ))}
        </div>
        <input
          type="text"
          value={secondary}
          onChange={(e) => handleSecondaryChange(e.target.value)}
          className="mt-2 w-full border px-2 py-1 rounded"
          placeholder="#hex"
        />
      </div>

      <div className="mb-4">
        <h3 className="font-medium text-gray-600 mb-2">Font</h3>
        <select
          value={font}
          onChange={handleFontChange}
          className="w-full border px-2 py-1 rounded"
        >
          {FONTS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default EditorSidebar;

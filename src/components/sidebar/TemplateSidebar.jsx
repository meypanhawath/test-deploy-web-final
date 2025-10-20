import React, { useEffect, useState } from "react";

// Predefined Google Fonts (you can add more or make it dynamic)
const googleFonts = [
  "Roboto",
  "Playfair Display",
  "Poppins",
  "Montserrat",
  "Lobster",
  "Fira Code",
  "Dancing Script",
];

export default function Sidebar({
  theme,
  setTheme,
  fontColor,
  setFontColor,
  fontFamily,
  setFontFamily,
}) {
  const [customColor, setCustomColor] = useState(fontColor);

  // Load selected Google Font dynamically
  useEffect(() => {
    const linkId = "google-font";
    let link = document.getElementById(linkId);

    if (!link) {
      link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }

    link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(
      / /g,
      "+"
    )}&display=swap`;
  }, [fontFamily]);

  // Update color when user types a code
  const handleColorChange = (e) => {
    setCustomColor(e.target.value);
    setFontColor(e.target.value);
  };

  return (
    <div className="w-72 bg-white border-l border-gray-200 p-4 flex flex-col gap-6 fixed right-0 top-0 bottom-0 shadow-lg z-10 overflow-y-auto">
      <h2 className="text-xl font-bold mb-2">🎨 Customization</h2>

      {/* Theme Switcher */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Sample Theme</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setTheme("light")}
            className={`p-2 rounded border ${
              theme === "light" ? "border-blue-500" : "border-gray-300"
            }`}
          >
            Light
          </button>
          <button
            onClick={() => setTheme("dark")}
            className={`p-2 rounded border text-white bg-gray-800 ${
              theme === "dark" ? "border-blue-500" : "border-gray-300"
            }`}
          >
            Dark
          </button>
        </div>
      </div>

      {/* Font Color Custom */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Font Color</h3>
        <div className="flex gap-2 mb-2">
          <input
            type="color"
            value={customColor}
            onChange={handleColorChange}
            className="w-10 h-10 border rounded cursor-pointer"
          />
          <input
            type="text"
            value={customColor}
            onChange={handleColorChange}
            placeholder="#000000 or rgb(0,0,0)"
            className="flex-1 border rounded p-2"
          />
        </div>
      </div>

      {/* Google Font Selector */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Font Style (Google Fonts)</h3>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full border p-2 rounded"
        >
          {googleFonts.map((font) => (
            <option
              key={font}
              value={font}
              style={{ fontFamily: font }}
            >
              {font}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

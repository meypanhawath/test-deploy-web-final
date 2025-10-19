import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import EditorSidebar from "../components/editor/EditorSidebar";
import EditorCanvas from "../components/editor/EditorCanvas";
import EditorToolbar from "../components/editor/EditorToolbar";
import useAutosave from "../hooks/useAutosave";

const Editor = () => {
  const defaultSections = ["About Me", "Education", "Skills", "Jobs", "Social Links"];
  const defaultStyles = { primary: "#6B36D0", secondary: "#D0A236", font: "Inter" };
  const defaultFormData = defaultSections.reduce((acc, s) => ({ ...acc, [s]: "" }), {});

  const [sections, setSections] = useState(defaultSections);
  const [formData, setFormData] = useState(defaultFormData);
  const [styleData, setStyleData] = useState(defaultStyles);

  const savePortfolio = useCallback(async (data) => {
    await fetch("/api/portfolio/autosave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    console.log("✅ Autosaved", data);
  }, []);

  useAutosave({ sections, content: formData, style: styleData }, savePortfolio, 1000);

  const handleRevert = () => {
    setFormData(defaultFormData);
    setStyleData(defaultStyles);
    setSections(defaultSections);
  };

  const handleSave = () => {
    savePortfolio({ sections, content: formData, style: styleData });
  };

  const handlePreview = () => {
    console.log("Preview clicked"); // implement preview modal or page later
  };

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 text-gray-800 mt-30">
      <EditorToolbar onSave={handleSave} onPreview={handlePreview} onRevert={handleRevert} />
      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden md:flex w-64 border-r border-gray-200 bg-white shadow-sm">
          <EditorSidebar
            sections={sections}
            setSections={setSections}
            styleData={styleData}
            setStyleData={setStyleData}
          />
        </aside>
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 overflow-y-auto p-6 md:p-10 bg-gray-100"
        >
          <EditorCanvas
            sections={sections}
            formData={formData}
            setFormData={setFormData}
            styleData={styleData}
          />
        </motion.main>
      </div>
    </section>
  );
};

export default Editor;

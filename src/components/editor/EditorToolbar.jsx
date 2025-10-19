import { toast } from "react-toastify";

const EditorToolbar = ({ onSave, onPreview, onRevert }) => {
  const handleRevert = () => {
    if (window.confirm("Are you sure you want to revert to default?")) {
      onRevert();
      toast.info("Reverted to default!");
    }
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white shadow-md border-b border-gray-200">
      <h1 className="font-semibold text-lg" style={{ color: "#6B36D0" }}>
        Portfolio Builder
      </h1>
      <div className="flex items-center gap-3">
        <button
          onClick={onSave}
          className="px-4 py-2 rounded-lg text-white font-medium transition"
          style={{ backgroundColor: "#6B36D0" }}
        >
          Save
        </button>
        <button
          onClick={onPreview}
          className="px-4 py-2 rounded-lg font-medium transition"
          style={{ backgroundColor: "#D0A236", color: "white" }}
        >
          Preview
        </button>
        <button
          onClick={handleRevert}
          className="px-4 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-100 transition"
        >
          Revert
        </button>
      </div>
    </header>
  );
};

export default EditorToolbar;

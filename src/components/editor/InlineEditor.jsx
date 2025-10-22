import React, { useState } from 'react';

const InlineEditor = ({ 
  value, 
  onSave, 
  isEditing, 
  type = 'text',
  className = '',
  placeholder = 'Click to edit',
  rows = 3
}) => {
  const [isEditingLocal, setIsEditingLocal] = useState(false);
  const [localValue, setLocalValue] = useState(value);

  const handleSave = () => {
    onSave(localValue);
    setIsEditingLocal(false);
  };

  const handleCancel = () => {
    setLocalValue(value);
    setIsEditingLocal(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && type !== 'textarea') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (!isEditing || !isEditingLocal) {
    return (
      <div 
        onClick={() => isEditing && setIsEditingLocal(true)}
        className={`cursor-pointer hover:border-black hover:border-2 rounded px-1 py-1 ${className}`}
        title="Double-click to edit"
      >
        {value || placeholder}
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <div className="relative">
        <textarea
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          rows={rows}
          className={`w-full p-2 border border-primary rounded focus:outline-none ${className}`}
          autoFocus
        />
        <div className="absolute top-full left-0 mt-1 text-xs">
          Press Enter to save, Escape to cancel
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        type={type}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={`p-1 border border-black rounded text-gray-400 focus:outline-none ${className}`}
        autoFocus
      />
      <div className="absolute top-full left-0 mt-1 text-xs text-gray-500">
        Press Enter to save, Escape to cancel
      </div>
    </div>
  );
};

export default InlineEditor;
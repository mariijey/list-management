import { useState, useEffect } from "react";
import type { ListItem } from "../App";

interface CreateModalProps {
  item: ListItem | null;
  onSubmit: (title: string, subtitle: string) => void;
  onClose: () => void;
}

function CreateModal({ item, onSubmit, onClose }: CreateModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
  });

  useEffect(() => {
    if (item) {
      setFormData({
        title: item.title,
        subtitle: item.subtitle,
      });
    } else {
      setFormData({
        title: "",
        subtitle: "",
      });
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title.trim() && formData.subtitle.trim()) {
      onSubmit(formData.title.trim(), formData.subtitle.trim());
    }
  };

  const handleInputChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  return (
    <div
      className="fixed inset-0 shadow-gray-600 transparent bg-opacity-25 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white/80 backdrop-blur-md rounded-lg shadow-xl p-6 w-full max-w-md mx-4 border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {item ? "Edit Item" : "Create New Item"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={handleInputChange("title")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              autoFocus
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="subtitle"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Subtitle
            </label>
            <input
              type="text"
              id="subtitle"
              value={formData.subtitle}
              onChange={handleInputChange("subtitle")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            >
              {item ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateModal;

import { useState } from "react";
import ListView from "./components/ListView";
import CreateModal from "./components/CreateModal";
// import CreateModal from "./components/CreateModal"; // Commented out because module is missing

export interface ListItem {
  id: string;
  dateCreated: string;
  title: string;
  subtitle: string;
}

function App() {
  const [items, setItems] = useState<ListItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ListItem | null>(null);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ListItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleSubmit = (title: string, subtitle: string) => {
    if (editingItem) {
      // Update existing item
      setItems(
        items.map((item) =>
          item.id === editingItem.id ? { ...item, title, subtitle } : item
        )
      );
    } else {
      // Create new item
      const newItem: ListItem = {
        id: Date.now().toString(),
        dateCreated: new Date().toLocaleString(),
        title,
        subtitle,
      };
      setItems([...items, newItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">List Management</h1>
          <button
            onClick={handleCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-colors"
          >
            Create
          </button>
        </div>

        <ListView items={items} onEdit={handleEdit} onDelete={handleDelete} />

        {isModalOpen && (
          <CreateModal
            item={editingItem}
            onSubmit={handleSubmit}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
}

export default App;

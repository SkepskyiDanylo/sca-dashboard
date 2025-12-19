import { useState, useEffect } from "react";
import api from "../utils/api";
import CatForm from "../components/CatForm";
import CatList from "../components/CatList";

export default function Home() {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    api.get("/cats").then(res => setCats(res.data));
  }, []);

  const handleAdd = (cat) => setCats(prev => [...prev, cat]);
  const handleUpdate = (updatedCat) => setCats(prev => prev.map(c => c.id === updatedCat.id ? updatedCat : c));
  const handleDelete = async (id) => {
    await api.delete(`/cats/${id}/`);
    setCats(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600">Spy Cats Dashboard</h1>
      <CatForm onAdd={handleAdd} />
      <CatList cats={cats} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}

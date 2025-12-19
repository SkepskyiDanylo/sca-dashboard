import { useState } from "react";
import api from "../utils/api";

export default function CatList({ cats, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [salaryInput, setSalaryInput] = useState("");

  const startEdit = (cat) => {
    setEditingId(cat.id);
    setSalaryInput(cat.salary);
  };

  const saveSalary = async (cat) => {
    try {
      const res = await api.patch(`/cats/${cat.id}/`, { salary: Number(salaryInput) });
      onUpdate(res.data);
      setEditingId(null);
    } catch (err) {
      alert(err.response?.data?.salary?.[0] || "Error updating salary");
    }
  };

  return (
    <div className="space-y-4">
      {cats.map(cat => (
        <div
          key={cat.id}
          className="p-4 bg-white rounded shadow flex justify-between items-center"
        >
          <div className="text-black">
            <p><strong>Name:</strong> {cat.name}</p>
            <p><strong>Experience:</strong> {cat.years_of_experience} years</p>
            <p><strong>Breed:</strong> {cat.breed}</p>
            <p>
              <strong>Salary:</strong>{" "}
              {editingId === cat.id ? (
              <input
                type="number"
                value={salaryInput}
                onChange={(e) => setSalaryInput(e.target.value)}
                className="border rounded w-24 px-2 py-1 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1000"
                step="1000"
                max="1000000"
                placeholder="Salary"
              />
            ) : (
              `$${cat.salary}`
            )}
            </p>
          </div>

          <div className="space-x-2">
            {editingId === cat.id ? (
              <>
                <button
                  onClick={() => saveSalary(cat)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(cat)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded"
                >
                  Edit Salary
                </button>
                <button
                  onClick={() => onDelete(cat.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

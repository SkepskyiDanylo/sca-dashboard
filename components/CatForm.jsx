import { useState } from "react";
import api from "../utils/api";

export default function CatForm({ onAdd }) {
  const [name, setName] = useState("");
  const [years_of_experience, setExperience] = useState("");
  const [breed, setBreed] = useState("");
  const [salary, setSalary] = useState("");
  const [errors, setErrors] = useState({}); // <- сюда будем сохранять ошибки

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // сброс ошибок перед отправкой

    try {
      const res = await api.post("/cats/", {
        name,
        years_of_experience,
        breed,
        salary: Number(salary),
      });
      onAdd(res.data);
      setName(""); setExperience(""); setBreed(""); setSalary("");
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data); // сохраняем ошибки
      } else {
        alert("Error adding cat");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow space-y-3">
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border p-2 rounded w-full"
          required
        />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name[0]}</p>}
      </div>

      <div>
        <input
          value={years_of_experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="Years of Experience"
          type="number"
          min="0"
          className="border p-2 rounded w-full"
          required
        />
        {errors.years_of_experience && (
          <p className="text-red-600 text-sm mt-1">{errors.years_of_experience[0]}</p>
        )}
      </div>

      <div>
        <input
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
          placeholder="Breed"
          className="border p-2 rounded w-full"
          required
        />
        {errors.breed && <p className="text-red-600 text-sm mt-1">{errors.breed[0]}</p>}
      </div>

      <div>
        <input
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
          type="number"
          min="1000"
          max="1000000"
          step="1000"
          className="border p-2 rounded w-full"
          required
        />
        {errors.salary && <p className="text-red-600 text-sm mt-1">{errors.salary[0]}</p>}
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Spy Cat
      </button>
    </form>
  );
}

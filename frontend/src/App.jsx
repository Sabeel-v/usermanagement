import React, { useEffect, useState } from "react";
import axios from "axios";

// Access the environment variable directly
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({
    name: "",
    age: "",
    place: "",
    image: null,
  });

  // Fetch all students
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      // Use the API_URL variable in your Axios call
      const res = await axios.get(`${API_URL}/students/`); 
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setNewStudent({ ...newStudent, image: files[0] });
    } else {
      setNewStudent({ ...newStudent, [name]: value });
    }
  };

  // Submit new student
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Django needs FormData for image uploads
    const formData = new FormData();
    formData.append("name", newStudent.name);
    formData.append("age", newStudent.age);
    formData.append("place", newStudent.place);
    if (newStudent.image) {
      formData.append("image", newStudent.image);
    }

    try {
      // Use the API_URL variable here as well
      await axios.post(`${API_URL}/students/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setNewStudent({ name: "", age: "", place: "", image: null });
      fetchStudents(); // refresh list
    } catch (err) {
      console.error("Error adding student:", err);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Students</h1>

      {/* Add Student Form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={newStudent.age}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="place"
          placeholder="Place"
          value={newStudent.place}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </form>

      {/* Student List */}
      <ul className="space-y-3">
        {students.map((s) => (
          <li
            key={s.id}
            className="border p-3 rounded flex flex-col gap-2"
          >
            <span>
              <strong>{s.name}</strong> — {s.age} — {s.place}
            </span>
            {s.image && (
             <img src={s.image} alt={s.name} width={120} />



            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
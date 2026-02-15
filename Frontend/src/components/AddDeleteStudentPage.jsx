import { useEffect, useState } from "react";
import BackToHome from "./BackToHome";
import {
  getStudents,
  addStudent,
  deleteStudent
} from "../api/student.api";

export default function AddDeleteStudentPage() {
  const [students, setStudents] = useState([]);
  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    getStudents()
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  };

  const handleAdd = () => {
    if (!roll || !name) return;
    addStudent({ roll, name })
      .then(() => {
        setRoll("");
        setName("");
        loadStudents();
      })
      .catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    deleteStudent(id)
      .then(() => loadStudents())
      .catch(err => console.log(err));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">Add and Delete Student</h1>
          <BackToHome />
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-slate-800">
            Student Management
          </h2>

          <div className="flex flex-wrap gap-2 mb-6">
            <input
              type="number"
              placeholder="Roll"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
              className="w-24 border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 min-w-[140px] border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              onClick={handleAdd}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-lg font-medium"
            >
              Add Student
            </button>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {students.length === 0 ? (
              <p className="text-slate-500 text-center py-8">No students yet. Add one above.</p>
            ) : (
              students.map((student) => (
                <div
                  key={student.id}
                  className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-200"
                >
                  <span className="font-medium text-slate-800">
                    {student.roll} – {student.name}
                  </span>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

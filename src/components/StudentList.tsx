import { useEffect, useState } from "react";
import axios from "axios";
import { decryptObject, encryptObject } from "../utils/crypto";
import type { StudentRecord, StudentPayload } from "./types";

const apiBase = "http://localhost:4000";

export default function StudentList() {
  const [students, setStudents] = useState<
    Array<{ id?: number; data: StudentPayload | null }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<StudentPayload>({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    course: "",
    password: "",
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await axios.get<StudentRecord[]>(`${apiBase}/students`);
      const mapped = res.data.map((rec) => ({
        id: rec.id,
        data: decryptObject<StudentPayload>(rec.payload),
      }));
      setStudents(mapped);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id?: number) {
    if (!id) return;
    if (!window.confirm("Delete student?")) return;
    await axios.delete(`${apiBase}/students/${id}`);
    load();
  }

  function startEdit(student: { id?: number; data: StudentPayload | null }) {
    if (!student.data || !student.id) return;
    setEditingId(student.id);
    setEditForm(student.data);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleUpdate() {
    if (!editingId) return;
    const encrypted = encryptObject(editForm);
    await axios.put(`${apiBase}/students/${editingId}`, { payload: encrypted });
    setEditingId(null);
    load();
  }

  return (
    <div className="bg-slate-200 p-4 rounded-md w-full flex flex-col items-center">
      <h3 className="text-2xl font-bold mb-2">Student List</h3>
      {loading && <div>Loading...</div>}
      <ul>
        {students.map((s) => (
          <li key={s.id} className="mb-2">
            {editingId === s.id ? (
              <div className="space-y-1">
                <input
                  type="text"
                  name="fullName"
                  value={editForm.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="border p-1 rounded w-full"
                />
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="border p-1 rounded w-full"
                />
                <input
                  type="text"
                  name="course"
                  value={editForm.course}
                  onChange={handleChange}
                  placeholder="Course"
                  className="border p-1 rounded w-full"
                />
                <div className="space-x-2">
                  <button
                    onClick={handleUpdate}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-500 text-white px-2 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : s.data ? (
              <div className="flex justify-between items-center">
                <span>
                  <strong>{s.data.fullName}</strong> — {s.data.email} —{" "}
                  {s.data.course}
                </span>
                <div className="space-x-1">
                  <button
                    onClick={() => startEdit(s)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div>Unable to decrypt record (id {s.id})</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

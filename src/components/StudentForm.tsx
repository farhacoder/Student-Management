import React, { useState } from "react";
import axios from "axios";
import { encryptObject } from "../utils/crypto";
import type { StudentPayload } from "./types";

const apiBase = "http://localhost:4000";

export default function StudentForm({ onSaved }: { onSaved?: () => void }) {
  const [form, setForm] = useState<StudentPayload>({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    course: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const encrypted = encryptObject(form);
      await axios.post(`${apiBase}/students`, { payload: encrypted });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        address: "",
        course: "",
        password: "",
      });
      onSaved?.();
    } catch (err) {
      console.error(err);
      alert("Failed to save student");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="bg-green-200  p-4 rounded-md w-64">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 w-full max-w-md mx-auto text-center"
        >
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Full name"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
          />
          <input
            name="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
            placeholder="Date of Birth"
          />
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
          />
          <input
            name="course"
            value={form.course}
            onChange={handleChange}
            placeholder="Course Enrolled"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <button className="bg-salte-800 border-4 border-black rounded" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Student"}
          </button>
        </form>
      </div>
    </>
  );
}

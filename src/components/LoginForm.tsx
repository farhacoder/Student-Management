import React, { useState } from "react";
import axios from "axios";
import { decryptObject } from "../utils/crypto";
import type { StudentRecord, StudentPayload } from "./types";

const apiBase = "http://localhost:4000";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.get<StudentRecord[]>(`${apiBase}/students`);
      const found = res.data.find((rec) => {
        const student = decryptObject<StudentPayload>(rec.payload);
        return student?.email === email && student?.password === password;
      });

      if (found) {
        setMessage(`Login successful! Welcome ${email}`);
      } else {
        setMessage("Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setMessage(" Error connecting to server");
    }
  }

  return (
    <div className="bg-red-200 w-64 flex flex-col items-center" >
      <h3 className="text-2xl">Login</h3>
      <form onSubmit={handleLogin} className="flex flex-col gap-2 p-4 text-center">
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-salte-800 border-4 border-black rounded">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

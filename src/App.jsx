import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Page/Login";
import Register from "./Page/Register";
import TreeFamily from "./Page/TreeFamily";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/treefamily" element={<TreeFamily />} />
    </Routes>
  );
}

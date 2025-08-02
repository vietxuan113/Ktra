import React from "react";
import { Routes, Route } from "react-router-dom";
import BookDetail from "../components/book/BookDetail";
import BookAdding from "../components/book/BookAdding";
import BookEditing from "../components/book/BookEditing";
import BookList from "../components/book/BookList";

export default function AppRouters() {
  return (
    <Routes>
      <Route path="/" element={<BookList />} />
      <Route path="/book/add" element={<BookAdding />} />
      <Route path="/book/edit/:bookId" element={<BookEditing />} />
      <Route path="/book/:bookId" element={<BookDetail />} />

    </Routes>
  );
}

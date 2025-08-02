import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { selectBookList, getBooks, removeBook } from "../../features/bookSlice";

export default function BookList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const books = useSelector(selectBookList);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); 

  const departmentMap = {
    1: "Phòng Kỹ thuật",
    2: "Phòng Kinh doanh",
    3: "Phòng Nhân sự",
    4: "Phòng Marketing",
    5: "Phòng Tài chính",
  };

  useEffect(() => {
    dispatch(getBooks());
  }, [dispatch]);

  const displayBooks = [...books]
    .filter(
      (book) =>
        book.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.startdate);
      const dateB = new Date(b.startdate);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  const handleCreate = (e) => {
    e.preventDefault();
    navigate("/book/add");
  };

  const handleRemoveBook = async (bookId, bookName) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove "${bookName}"?`
    );
    if (!confirmed) return;

    try {
      dispatch(removeBook(bookId));
      alert(`Remove book successfully!!!`);
      window.location.reload();
    } catch (err) {
      console.error("Failed to remove book:", err);
      alert("Failed to remove book.");
    }
  };

  return (
    <div className="main-content">
      <h2>Product List</h2>

      <input
        type="text"
        placeholder="Tìm kiếm theo tên hoặc email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "8px",
          width: "300px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={{
          marginLeft: "20px",
          padding: "8px 12px",
          borderRadius: "4px",
          cursor: "pointer",
          border: "1px solid #999",
          backgroundColor: "#f9f9f9",
        }}
      >
        <option value="asc">Sắp xếp ngày tăng dần</option>
        <option value="desc">Sắp xếp ngày giảm dần</option>
      </select>

      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Start Date</th>
              <th>
                <a href="#" className="btn btn-add" onClick={handleCreate}>
                  Create
                </a>
              </th>
            </tr>
          </thead>
          <tbody>
            {displayBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.fullname}</td>
                <td>{book.email}</td>
                <td>{book.position}</td>
                <td>{departmentMap[book.department] || "Không xác định"}</td>
                <td>{book.startdate}</td>
                <td>
                  <Link to={`/book/${book.id}`} className="btn btn-view">
                    View
                  </Link>
                  <Link to={`/book/edit/${book.id}`} className="btn btn-edit">
                    Edit
                  </Link>
                  <a
                    href="#"
                    className="btn btn-remove"
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveBook(book.id, book.fullname);
                    }}
                  >
                    Remove
                  </a>
                </td>
              </tr>
            ))}
            {displayBooks.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "#999" }}>
                  Không tìm thấy kết quả.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

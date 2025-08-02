import React, { useState } from "react";
import { selectBookAdded, addBook } from "../../features/bookSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function BookAdding() {
  const [book, setBook] = useState({
    fullname: "",
    email: "",
    position: "",
    department: "",
    startdate: "",
  });

  const { bookId } = useParams();
  const isCreate = !bookId;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bookAdded = useSelector(selectBookAdded);

  function handleChange(event) {
    setBook({
      ...book,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit() {
    dispatch(addBook(book));
    setBook(bookAdded);
    alert(
      `${isCreate ? "Create" : "Edit"} book ${JSON.stringify(
        book
      )} successfully!!!`
    );
    navigate("/");
  }

  const getBackBookList = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Add nhân sự</h2>
      <form>
        <fieldset
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Full Name:
            </label>
            <input
              name="fullname"
              value={book.fullname}
              onChange={handleChange}
              placeholder="fullname"
              style={{ width: "100%", padding: "8px" }}
              required
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Email:
            </label>
            <textarea
              name="email"
              value={book.email}
              onChange={handleChange}
              placeholder="email"
              rows={3}
              style={{ width: "100%", padding: "8px" }}
              required
            />
          </div>

          <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", marginBottom: "5px" }}>
                Position:
              </label>
              <input
                type="number"
                name="position"
                value={book.position}
                onChange={handleChange}
                placeholder="position"
                style={{ width: "100%", padding: "8px" }}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", marginBottom: "5px" }}>
                Department:
              </label>
              <select
                name="department"
                value={book.department}
                onChange={handleChange}
                style={{ width: "100%", padding: "8px" }}
                required
              >
                <option value="">-- Chọn phòng ban --</option>
                <option value="1">Phòng Kế toán</option>
                <option value="2">Phòng Nhân sự</option>
                <option value="3">Phòng Kỹ thuật</option>
                <option value="4">Phòng Marketing</option>
                <option value="5">Phòng Bán hàng</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Start Date:
            </label>
            <input
              type="date"
              name="startdate"
              value={book.startdate}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
              required
            />
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              type="button"
              onClick={getBackBookList}
              style={{
                padding: "10px 20px",
                backgroundColor: "#ccc",
                border: "none",
                marginRight: "10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              style={{
                padding: "10px 20px",
                backgroundColor: "#4CAF50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

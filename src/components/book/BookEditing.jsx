import React, { useEffect, useState } from "react";
import {
  selectSuccess,
  getBook,
  selectBookDetail,
  editBook,
} from "../../features/bookSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function BookEditing() {
  const [book, setBook] = useState({
    id: "",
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
  const bookDetail = useSelector(selectBookDetail);
  const success = useSelector(selectSuccess);

  const getBookEditing = async () => {
    if (!bookDetail || bookDetail.id !== bookId) {
      dispatch(getBook(bookId));
    } else {
      const { id, fullname, email, position, department, startdate } =
        bookDetail;
      setBook({ id, fullname, email, position, department, startdate });
    }
  };

  useEffect(() => {
    getBookEditing();
    // eslint-disable-next-line
  }, [success]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBook((prevBook) => ({
      ...prevBook,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    dispatch(editBook(book));
    alert(
      `${isCreate ? "Create" : "Edit"} book ${JSON.stringify(
        book
      )} successfully!`
    );
    navigate("/");
  };

  const getBackBookList = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: "40px", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          maxWidth: "700px",
          width: "100%",
          padding: "30px",
          backgroundColor: "#f9f9f9",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          {isCreate ? "📘 Create Book" : "✏️ Edit "}
        </h2>

        <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {[
            { label: "ID", name: "id", readOnly: true },
            { label: "FullName", name: "fullname" },
            { label: "Email", name: "email" },
            { label: "position", name: "position", type: "number" },
            { label: "department", name: "department" },
            { label: "startdate", name: "startdate",type: "date" },
          ].map(({ label, name, type = "text", readOnly = false }) => (
            <div key={name} style={rowStyle}>
              <label style={labelStyle}>{label}:</label>
              {name === "department" ? (
              <select
                name="department"
                value={book.department || ""}
                onChange={handleChange}
                style={inputStyle}
                required
              >
                <option value="">-- Chọn phòng ban --</option>
                <option value="1">Phòng Kế toán</option>
                <option value="2">Phòng Nhân sự</option>
                <option value="3">Phòng Kỹ thuật</option>
                <option value="4">Phòng Marketing</option>
                <option value="5">Phòng Bán hàng</option>
              </select>
              ) : (
              <input
                style={inputStyle}
                name={name}
                type={type}
                value={book[name] || ""}
                onChange={handleChange}
                readOnly={readOnly}
                required={!readOnly}
              />
               )}
            </div>
          ))}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <button
              type="button"
              onClick={getBackBookList}
              style={{ ...buttonStyle, backgroundColor: "#888" }}
            >
              🔙 Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              style={{ ...buttonStyle, backgroundColor: "#007bff" }}
            >
              {isCreate ? "➕ Create" : "💾 Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const rowStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const labelStyle = {
  width: "120px",
  fontWeight: "bold",
};

const inputStyle = {
  flex: 1,
  padding: "10px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

const buttonStyle = {
  padding: "10px 20px",
  color: "#fff",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

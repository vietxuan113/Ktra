import React, { useEffect } from "react";
import {
  selectBookDetail,
  getBook,
  removeBook,
} from "../../features/bookSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function BookDetail() {
  const { bookId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bookDetail = useSelector(selectBookDetail);

  useEffect(() => {
    if (bookId) {
      dispatch(getBook(bookId));
    }
// eslint-disable-next-line
  }, []);

  const getBackBookList = () => {
    navigate("/");
  };

  const removeCurrentBook = () => {
    if (bookId) {
      dispatch(removeBook(bookId));
      alert(`Removed book "${bookDetail?.fullname}" successfully!`);
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "30px", display: "flex", justifyContent: "center" }}>
      {bookDetail ? (
        <div
          style={{
            maxWidth: "500px",
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            backgroundColor: "#fdfdfd",
          }}
        >
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Quan li nhan su</h2>

          <p><strong>ID:</strong> {bookDetail.id}</p>
          <p><strong>FullName:</strong> {bookDetail.fullname}</p>
          <p><strong>Email:</strong> {bookDetail.email}</p>
          <p><strong>Position:</strong> ${bookDetail.position}</p>
          <p><strong>Department	:</strong> {bookDetail.department}</p>
          <p><strong>Startdate:</strong> {bookDetail.startdate}</p>

          <div style={{ marginTop: "25px", textAlign: "center" }}>
            <button
              onClick={getBackBookList}
              style={{
                padding: "10px 20px",
                marginRight: "15px",
                backgroundColor: "#888",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🔙 Back
            </button>
            <button
              onClick={removeCurrentBook}
              style={{
                padding: "10px 20px",
                backgroundColor: "#d9534f",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🗑️ Remove
            </button>
          </div>
        </div>
      ) : (
        <p>Loading book detail...</p>
      )}
    </div>
  );
}

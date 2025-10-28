import { useEffect, useState } from "react";
import { fetchBooks, deleteBook } from "../api"; // ✅ use named imports

function BookList() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const res = await fetchBooks();
    setBooks(res.data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {books.map((b) => (
          <tr key={b._id}>
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.genre}</td>
            <td>${b.price}</td>
            <td>
              <button
                onClick={() => handleDelete(b._id)}
                className="btn btn-sm btn-danger"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookList;

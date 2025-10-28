// src/components/EditBookModal.js

import React, { useState, useEffect } from 'react';
import { updateBook } from '../api'; // Assuming your API functions are here

function EditBookModal({ book, show, onClose, onUpdate }) {
    // Initialize form state with the current book data
    const [form, setForm] = useState(book || {});

    // Effect to update the form state whenever a new 'book' prop is passed
    useEffect(() => {
        setForm(book || {});
    }, [book]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Prepare payload, ensuring price is converted to a number
        const payload = {
            ...form,
            price: parseFloat(form.price) || 0
        };

        try {
            // Call the updateBook API function with the book's ID and payload
            const res = await updateBook(book._id, payload);
            
            // Notify the parent component (BookList) that the book was updated
            onUpdate(res.data); 
            onClose();

        } catch (error) {
            console.error("Error updating book:", error.response?.data || error);
            alert("Failed to update book. Check data types and required fields.");
        }
    };

    if (!show || !book) {
        return null;
    }

    return (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <form onSubmit={handleSubmit}>
                        <div className="modal-header">
                            <h5 className="modal-title">Edit Book: {book.title}</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body">
                            
                            {/* Input for Title */}
                            <div className="mb-3">
                                <label className="form-label">Title</label>
                                <input name="title" value={form.title || ''} onChange={handleChange} className="form-control" required />
                            </div>

                            {/* Input for Author */}
                            <div className="mb-3">
                                <label className="form-label">Author</label>
                                <input name="author" value={form.author || ''} onChange={handleChange} className="form-control" required />
                            </div>

                            {/* Input for Genre */}
                            <div className="mb-3">
                                <label className="form-label">Genre</label>
                                <input name="genre" value={form.genre || ''} onChange={handleChange} className="form-control" required />
                            </div>

                            {/* Input for Price */}
                            <div className="mb-3">
                                <label className="form-label">Price</label>
                                <input name="price" type="number" step="0.01" value={form.price || ''} onChange={handleChange} className="form-control" required />
                            </div>

                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                            <button type="submit" className="btn btn-primary">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditBookModal;
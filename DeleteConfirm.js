// src/components/DeleteConfirm.js

import React from 'react';
import { deleteBook } from '../api'; // Assuming your API functions are here

function DeleteConfirm({ book, show, onClose, onDelete }) {
    
    // Function to handle the actual deletion
    const handleDelete = async () => {
        try {
            // Call the deleteBook API function with the book's ID
            await deleteBook(book._id);
            
            // Close the modal and notify the parent component (e.g., BookList)
            // that the book has been deleted, so it can update the list.
            onDelete(book._id);
            onClose();
            
        } catch (error) {
            console.error("Error deleting book:", error);
            alert("Failed to delete book.");
        }
    };

    // If 'show' is false, return null (don't render the modal)
    if (!show) {
        return null;
    }

    return (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Confirm Deletion</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <p>Are you sure you want to delete the book: <strong>{book.title}</strong>?</p>
                        <small className="text-danger">This action cannot be undone.</small>
                    </div>
                    <div className="modal-footer">
                        <button 
                            type="button" 
                            className="btn btn-secondary" 
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-danger" 
                            onClick={handleDelete}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DeleteConfirm;
import { useState, useEffect } from 'react';
import BooksApi from '../../api/BooksApi';

export default function BooksList() {
    const [books, setBooks] = useState([]);
    const [errors, setErrors] = useState(null);

    const getBooks = async () => {
        try {
            const response = await BooksApi.getBooks();
            setBooks(response);
        } catch (error) {
            setErrors(error);
        }
    };

    const handleViewClick = (bookID) => {
        alert(`View Book ${bookID}`);
    };

    const handleUpdateClick = (bookID) => {
        alert(`Update Book ${bookID}`);
    };

    const handleDeleteClick = async (bookID) => {
        alert(`Delete Book ${bookID}`);
        try {
            const response = await BooksApi.deleteBook(bookID);
            console.log(`Book Deleted Successfully ${bookID}`);
            getBooks(); 
        } catch (error) {
            setErrors(error);
        }
    };

    useEffect(() => {
        getBooks();
    }, []);

    return (
        <div>
            <h2>Books List</h2>

            <table border="1" cellSpacing="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Rating</th>
                        <th>Operations</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((book) => {
                        return (
                            <tr key={book.book_id}>
                                <td>{book.book_id}</td>
                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.price}</td>
                                <td>{book.rating}</td>
                                <td>
                                    <button onClick={() => handleViewClick(book.book_id)}>View</button>
                                    <button onClick={() => handleUpdateClick(book.book_id)}>Update</button>
                                    <button onClick={() => handleDeleteClick(book.book_id)}>Delete</button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

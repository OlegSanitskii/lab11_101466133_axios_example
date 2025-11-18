import axiosInstance from './Axiosinstance';

const BookApi = {
    getBooks: async () => {
        try {
            const response = await axiosInstance.get("/books");
            return response.data.data;
        } catch (error) {
            throw new Error(error);
        }
    },

    deleteBook: async (bookID) => {
        try {
            const response = await axiosInstance.delete(`/books/${bookID}`);
            return response.data;
        } catch (error) {
            throw new Error(error);
        }
    }
};

export default BookApi;

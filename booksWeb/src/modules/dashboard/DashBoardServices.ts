import api from "../../apiservices/axios/Axios";

// get api for the books data
export const getBooks = async () => {
  const { data } = await api.get("/books");
  return data;
};

//posting a new book
export const addBook = async (book: { title: string; author: string }) => {
  const { data } = await api.post("/books", book);
  return data;
};

//updating the books
export const updateBook = async (
  id: string,
  book: { title: string; author: string }
) => {
  const { data } = await api.put(`/books/${id}`, book);
  return data;
};

// deleting the particular book with the id
export const deleteBook = async (id: string) => {
  await api.delete(`/books/${id}`);
  return id; // return id to filter out in UI if needed
};

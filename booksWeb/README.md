Book Management App

This project is a React + TypeScript application for managing books. It allows users to add, view, and delete books. The app focuses on form validation, interactive tables, and smooth API handling.

Functionality ->

Add Book

Users can add a new book by filling in the form.

Validation is handled using Zod + React Hook Form (title, author, genre, year, status).

Year field only accepts valid integers (string inputs are converted and validated).

View Books

All books are displayed in a Material-UI DataGrid.

Table headers have a light orange background.

All table cells, including buttons, are center-aligned.

Delete Book

Each row has a delete button.

On success, the books list is automatically refetched using React Query.

Tech Stack

React (TypeScript) → core framework

Material-UI (MUI DataGrid) → for table and UI styling

TailwindCSS → for utility-first styling (buttons, colors, hover effects)

React Query → for data fetching, caching, mutations, and auto-refetching

React Hook Form + Zod → for form handling and validation

API Handling

Data Fetching

useQuery(["books"], getBooks) is used to fetch the list of books.

When navigating back to the page, React Query ensures the data is fresh (or refetched if stale).

Mutations (Delete, Add, etc.)

useMutation is used for deleting books.

On success, queryClient.invalidateQueries(["books"]) is called to trigger a refetch of the books list.

Error Handling

If an API call fails, errors can be caught inside onError of useMutation or useQuery.

This allows showing proper error messages (e.g., network failure, server errors).
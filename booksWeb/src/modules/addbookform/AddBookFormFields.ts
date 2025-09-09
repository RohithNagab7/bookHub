export const BookFields = {
  TITLE: "title",
  AUTHOR: "author",
  GENRE: "genre",
  YEAR: "year",
  STATUS: "status",
};

export const BookMapping = {
  [BookFields.TITLE]: {
    heading: "Title",
    name: "title",
    type: "text",
    required: true,
  },
  [BookFields.AUTHOR]: {
    heading: "Author",
    name: "author",
    type: "text",
    required: true,
  },
  [BookFields.GENRE]: {
    heading: "Genre",
    name: "genre",
    type: "select",
    required: true,
    item: [
      { key: "fantasy", val: "Fantasy" },
      { key: "horror", val: "Horror" },
      { key: "comedy", val: "Comedy" },
    ],
  },
  [BookFields.YEAR]: {
    heading: "Published Year",
    name: "year",
    type: "number",
    required: true,
  },
  [BookFields.STATUS]: {
    heading: "Status",
    name: "status",
    type: "select",
    required: true,
    item: [
      { key: "available", val: "Available" },
      { key: "issued", val: "Issued" },
    ],
  },
};

export const BookFormFields = [
  BookMapping[BookFields.TITLE],
  BookMapping[BookFields.AUTHOR],
  BookMapping[BookFields.GENRE],
  BookMapping[BookFields.YEAR],
  BookMapping[BookFields.STATUS],
];

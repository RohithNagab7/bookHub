import axios from "axios";

const api = axios.create({
  baseURL: "/api", // replace UNIQUE_KEY
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

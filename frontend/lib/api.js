import axios from "axios";

const api = axios.create({
  // One shared Axios client keeps requests consistent across the app.
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
});

export default api;

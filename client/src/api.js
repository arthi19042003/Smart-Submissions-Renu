import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3000/api", // ✅ must match your backend route prefix
});

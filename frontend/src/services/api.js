import axios from "axios";

const API = axios.create({
  baseURL: "https://portfolio-task-manager-i5n1.onrender.com",
});

export default API;
import axios from "axios";

export const teacherApi = axios.create({
  baseURL: "http://localhost:5000"
});

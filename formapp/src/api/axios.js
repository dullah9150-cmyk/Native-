import axios from "axios";

const api = axios.create({
  baseURL: "https://api.waifu.im/v1/images",
  timeout: 5000,
});

export default api;

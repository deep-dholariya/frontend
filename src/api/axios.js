import axios from "axios";

const API = axios.create({
  baseURL: "https://backend-ebon-eight-39.vercel.app/api",
  withCredentials: true, // send cookies
});

export default API;
import axios from "axios";

const API_BASE =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api"
    : process.env.REACT_APP_BASE_URL ||
      "https://sneakercrud-api-06ef40413686.herokuapp.com/api";

const API_URL = `${API_BASE}/auth`;

const signup = (name, email, password) => {
  return axios
    .post(`${API_URL}/signup`, { name, email, password })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    });
};

const login = (email, password) => {
  return axios
    .post(`${API_URL}/login`, { email, password })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

const getToken = () => localStorage.getItem("token");

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

const authService = {
  signup,
  login,
  logout,
  getToken,
  getCurrentUser,
};

export default authService;

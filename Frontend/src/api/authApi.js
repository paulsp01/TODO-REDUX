
import axios from "axios";

const BASE_URL = "http://localhost:8001/api/v1";

const register = async ( {name, email, password} ) => {
  return axios.post(
    `${BASE_URL}/users/register`,
    { name, email, password },
    { withCredentials: true }
  );
};

const login = async ( {email, password} ) => {
  return axios.post(
    `${BASE_URL}/users/login`,
    { email, password },
    { withCredentials: true }
  );
};

const getAllUsers = async () => {
  return axios.get(
    `${BASE_URL}/users/get-users`,
    { withCredentials: true }
  );
};

const getCurrentUser = async (userId) => {
  return axios.get(
    `${BASE_URL}/users/me`,
    { withCredentials: true }
  );
};


const deleteUser = async (userId) => {
  return axios.delete(
    `${BASE_URL}/users/${userId}`,
    { withCredentials: true }
  );
};

const updateUserRole = async (userId, role) => {
  return axios.put(
    `${BASE_URL}/users/update-role/${userId}`,
    { role },
    { withCredentials: true }
  );
};

const logout = async () => {
  return axios.post(
    `${BASE_URL}/users/logout`,
    {},
    { withCredentials: true }
  );
};

export {
  register,
  login,
  getAllUsers,
  getCurrentUser,
  deleteUser,
  updateUserRole,
  logout
};

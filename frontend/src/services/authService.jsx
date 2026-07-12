import axiosInstance from "./axiosInstance";

// POST /auth/login -> { token, user }
export const loginUser = async (credentials) => {
  const { data } = await axiosInstance.post("/auth/login", credentials);
  return data;
};

// POST /auth/register -> { token, user }
export const registerUser = async (payload) => {
  const { data } = await axiosInstance.post("/auth/register", payload);
  return data;
};

// GET /auth/me -> { user }
export const getCurrentUser = async () => {
  const { data } = await axiosInstance.get("/auth/me");
  return data;
};

export default { loginUser, registerUser, getCurrentUser };
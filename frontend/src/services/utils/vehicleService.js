import api from "./api";

const vehicleService = {
  getAll: async (params = {}) => {
    const { data } = await api.get("/vehicles", { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/vehicles/${id}`);
    return data;
  },

  create: async (vehicleData) => {
    const { data } = await api.post("/vehicles", vehicleData);
    return data;
  },

  update: async (id, vehicleData) => {
    const { data } = await api.put(`/vehicles/${id}`, vehicleData);
    return data;
  },

  remove: async (id) => {
    const { data } = await api.delete(`/vehicles/${id}`);
    return data;
  },

  purchase: async (id) => {
    const { data } = await api.post(`/vehicles/${id}/purchase`);
    return data;
  },
};

export default vehicleService;
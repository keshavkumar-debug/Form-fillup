import axios from "axios";

const API= axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api"
});

export const registerUser= async (userData)=>{
    const response= await API.post("/users/register", userData);
    return response.data;
};

export const getAllUsers= async()=>{
    const response= await API.get("/users");
    return response.data;
};

export const getUserById= async(id)=>{
    const response= await API.get(`/users/${id}`);
    return response.data;
};

export const updateUser= async(id, userData)=>{
    const response= await API.put(`/users/${id}`, userData);
    return response.data;
};

export const deleteUser= async(id)=>{
    const response= await API.delete(`/users/${id}`);
    return response.data;
};


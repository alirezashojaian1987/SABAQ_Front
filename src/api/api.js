import axios from "axios";
import Cookies from "js-cookie";

const baseUrl = "http://127.0.0.1:8000"
const apiUrl = "http://127.0.0.1:8000/api"

export const getToken = async (payload) => {
    const res = await axios.post(`${apiUrl}/token/`, payload);
    return res.data;
}

export const getNewToken = async (payload) => {
    const res = await axios.post(`${apiUrl}/token/refresh/`, payload);
    return res.data;
}

export const getUserInfo = async (token) => {
    const res = await axios.get(`${apiUrl}/accounts/userinfo/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return res.data;
}

export const logout = async (refresh) => {
    const res = await axios.post(`${apiUrl}/accounts/logout/`, {refresh: refresh});

    return res.data;
}
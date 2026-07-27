import axios from "axios";
// import Cookies from "js-cookie";

import type { Child } from "../types/Child";
import type { Parent } from "../types/Parent";
import type { User } from "../types/user";
import type { RegisterPayload } from "../types/register";

// const baseUrl = "http://127.0.0.1:8000"
const apiUrl = "http://127.0.0.1:8000/api"

export const getToken = async (payload:{username:string; password:string}) => {
    const res = await axios.post(`${apiUrl}/token/`, payload);
    return res.data;
}

export const getNewToken = async (payload:{refresh:string}) => {
    const res = await axios.post(`${apiUrl}/token/refresh/`, payload);
    return res.data;
}

export const getUserInfo = async (token:string):Promise<User> => {
    const res = await axios.get(`${apiUrl}/accounts/userinfo/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return res.data;
}

export const logout = async (refresh:string) => {
    const res = await axios.post(`${apiUrl}/accounts/logout/`, {refresh: refresh});

    return res.data;
}

//child
export const getChildren=async(token:string):Promise<Child[]>=>{
    const res=await axios.get(`${apiUrl}/accounts/get/children`,{
        headers:{
            Authorization:`Bearer ${token}`,
        },
    })
    
    return res.data;
};

export const registerUser=async(payload:RegisterPayload)=>{
    const res=await axios.post(`${apiUrl}/accounts/register/`,payload);
    return res.data;
};

// Children admin list
export const getAllChildren=async(token:string):Promise<Child[]>=>{
    const res=await axios.get(`${apiUrl}/accounts/all/child`,{
        headers:{
            Authorization:`Bearer ${token}`,
        },
    });
    return res.data;
};

// parent admin list
export const getAllParents = async (token: string): Promise<Parent[]> => {
    const res=await axios.get(`${apiUrl}/accounts/all/parents/`, {
        headers:{
            Authorization:`Bearer ${token}`,
        },
    });
    return res.data;
};
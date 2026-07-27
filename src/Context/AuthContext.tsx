import { createContext,useContext,useEffect,useState } from "react";
import Cookies from "js-cookie";
import {getUserInfo} from "../api/api.js";

import type { User } from "../types/user";

type AuthContextType={
    user:User | null;
    loading:boolean;
    refreshUser:()=>Promise<void>;
};

const AuthContext=createContext<AuthContextType>({
    user:null,
    loading:true,
    refreshUser:async()=>{},
});

export function AuthProvider({children}:{children:React.ReactNode}){
    const [user,setUser]=useState<User | null>(null);
    const [loading,setLoading]=useState(true);

    const fetchUser=async()=>{
        setLoading(true);
        try{
            const token=Cookies.get("token");
            if(!token){
                setUser(null);
                return;
            }

            const data=await getUserInfo(token);
            console.log(data);
            console.log("Role:",data.role);
            setUser(data);
        }
        catch(error){
            console.log(error);
            setUser(null);
        }
        finally{
            setLoading(false);
        }
    };
    useEffect(()=>{
        fetchUser();
    },[]);

    return(
        <AuthContext.Provider value={{user,loading,refreshUser:fetchUser,}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth=()=>useContext(AuthContext);
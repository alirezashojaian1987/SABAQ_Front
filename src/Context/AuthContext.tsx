import { createContext,useContext,useEffect,useState } from "react";
import Cookies from "js-cookie";
import {getUserInfo} from "../api/api.js";

import type { User } from "../types/user";

type AuthContextType={
    user:User | null;
    loading:boolean;
};

const AuthContext=createContext<AuthContextType>({
    user:null,
    loading:true,
});

export function AuthProvider({children}:{children:React.ReactNode}){
    const [user,setUser]=useState<User | null>(null);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const fetchUser=async()=>{
            try{
                const token=Cookies.get("token");
                if(!token){
                    setUser(null);
                    setLoading(false);
                    return;
                }

                const data=await getUserInfo(token);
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
        fetchUser();
    },[]);

    return(
        <AuthContext.Provider value={{user,loading}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth=()=>useContext(AuthContext);
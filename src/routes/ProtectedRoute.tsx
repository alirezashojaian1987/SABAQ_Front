import { useAuth } from "../Context/AuthContext";
import { Navigate } from "react-router-dom";

type Props={
    children:React.ReactNode;
    allowedRoles:string[];
};

export default function ProtectedRoute({ children,allowedRoles }:Props){
    const {user,loading}=useAuth();
    if(loading){
        return<div>Loading...</div>
    }

    if(!user){
        return<Navigate to="/" replace/>;
    }

    if(!allowedRoles.includes(user.role)){
        return<Navigate to="/dashboard" replace/>
    }

    return <>{children}</>
}
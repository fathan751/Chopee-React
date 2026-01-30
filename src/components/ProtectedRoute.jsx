import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({children}) => {
  

  const token = localStorage.getItem("token")

  if(token){
    return (children || <Outlet/>)
  }else{
    return <Navigate to={'/login'}/>
  }
}

export default ProtectedRoute
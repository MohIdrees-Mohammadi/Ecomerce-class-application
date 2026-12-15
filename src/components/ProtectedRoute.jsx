import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {

    const auth = localStorage.getItem("token");

    if (!auth){
        return <Navigate to={"/auth"} replace />
    }

    return children;

}

export default ProtectedRoute
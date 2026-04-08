import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom"
import Login from "../pages/Login"
import { useEffect, useState } from "react"


import { type } from "@testing-library/user-event/dist/type"
import StaffRouter from "./BranchRouter"

const Router = () => {
    
    const [isLogin,setIsLogin] = useState(localStorage.getItem("token") ? true : false)


    return (
        <BrowserRouter>
            <Routes>
                {
                    isLogin ? 
                    <Route path="/*" element={<StaffRouter setIsLogin={setIsLogin} />} /> 
                    : 
                    <Route path="/" element={<Login setIsLogin={setIsLogin} />} />
                }
            </Routes>
        </BrowserRouter>
    )
}

export default Router
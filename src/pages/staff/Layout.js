import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { PublicContext } from "../../components/provider/staff/PublicProvider"
import Autentication from "../../services/Autentication"

const StaffLayout = ({children}) => {
        
        const navigate = useNavigate();
        const { setIsLogin, setActiveMenu, activeMenu } = useContext(PublicContext);

        const handleLogout = () => {
                const autentication = new Autentication()

                autentication.logout()
                .then(data => {
                        localStorage.removeItem("token")
                        setIsLogin(false)
                        navigate("/")
                }).catch(err => {
                        console.log(err);
                        
                })
        }

        const menuClass = "border-b w-full text-right flex items-center gap-2 p-4 text-sm text-slate-700";

        return (
                <>
                        <div className="bg-gray-500 h-10 w-full flex justify-end p-1.5">
                                <div onClick={() => handleLogout()} className="bg-white cursor-pointer rounded w-20 text-sm flex items-center justify-center h-7 text-center">خروج</div>
                        </div>
                        <div className="flex">
                                <div className="h-screen w-72 border-l">
                                        <Link to={"/persons"} onClick={() => setActiveMenu('/persons')} className={activeMenu === '/persons' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/persons' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>اشخاص</span>
                                        </Link>
                                        <Link to={"/products"} onClick={() => setActiveMenu('/products')} className={activeMenu === '/products' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/products' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>انبار</span>
                                        </Link>
                                        <Link to={"/factors"} onClick={() => setActiveMenu('/factors')} className={activeMenu === '/factors' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/factors' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>فاکتور</span>
                                        </Link>
                                        <Link to={"/staffs"} onClick={() => setActiveMenu('/staffs')} className={activeMenu === '/staffs' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/staffs' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>کارکنان</span>
                                        </Link>
                                        <Link to={"/roles"} onClick={() => setActiveMenu('/roles')} className={activeMenu === '/roles' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/roles' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>نقش ها</span>
                                        </Link>
                                        <Link to={"/reports"} onClick={() => setActiveMenu('/reports')} className={activeMenu === '/reports' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                <div className={`${activeMenu === '/reports' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                <span>گزارشات</span>
                                        </Link>
                                </div>
                                <div className="bg-neutral-50/50 w-11/12 h-screen overflow-y-auto pb-5">
                                        {children}
                                </div>
                        </div>
                </>
        )
}

export default StaffLayout
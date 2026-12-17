import { createContext, useCallback, useEffect, useMemo, useState } from "react"
import { Link, useNavigate, useResolvedPath, useSearchParams } from "react-router-dom"
import StaffLayout from "../../../pages/staff/Layout";
import Autentication from "../../../services/Autentication";
import ProfileService from "../../../services/Profile";
import Jalali from "jalali"

export const PublicContext = createContext();
const PublicProvider = ({children,setIsLogin}) => {
        const navigate = useNavigate()
        const [alert,setAlert] = useState({
                msg : ""
        })
        const [alertWidth,setAlertWidth] = useState(0)
        const [activeMenu,setActiveMenu] = useState(useResolvedPath().pathname);
        const [deleteModal,setDeleteModal] = useState({})

        const Profile = new ProfileService();
        const [profile,setProfile] = useState({});
        const [permissions,setPermissions] = useState([]);

        

        useEffect(() => {
                Profile.show()
                .then((d) => {
                        setProfile(d.data.user);
                })
                .catch((e) => {
                        if(e.response?.status === 401)
                        handleLogout()
                });

                Profile.getPermissions()
                .then((d) => {
                        setPermissions(d.data.permissions);
                })
                .catch((e) => {
                        if(e.response?.status === 401)
                        handleLogout()
                });
        },[])

        const showAlert = useCallback(() => {
                if (alert.msg.length > 0){
                        if(alertWidth === 0 && alert.msg.length > 0)
                                changeAlertWidth()
                        return (
                                <div
                                className={`fixed z-50 shadow-md right-10 top-10 w-72 h-14 rounded overflow-hidden text-white flex items-center text-sm font-bold ${alert.type == "success" ? "bg-green-500 " : "bg-red-500 "}`}
                                >
                                        <div className=" px-4">
                                                {alert.msg}
                                        </div>
                                        <div style={{width : alertWidth+"%"}} className={`absolute h-1 z-50 bottom-0 left-0 ${alert.type == "success" ? " bg-green-100 " : " bg-red-100 "}`}></div>
                                </div>
                );

                
        }

        },[alert,alertWidth]);

        const changeAlertWidth = () => {
                const timer = setInterval(() => {
                        
                        setAlertWidth(prev => {
                                
                                if(Math.round(prev) === 100){
                                        setAlertWidth(0)
                                        clearInterval(timer)
                                        setAlert({
                                                msg : ""
                                        })
                                }
                        
                                return prev + 0.1
                        })
                        
                },10)
        }

        const handleLogout = () => {
                localStorage.removeItem("token")
                setIsLogin(false)
                navigate("/")
        }

        const resetDeleteModal = () => setDeleteModal({
                        show : false,
                        func : "",
                        data : "",
        })
        

        const showConfirmDelete = () => {
                if(deleteModal.show)
                {
                        
                        return (
                                <div className="fixed z-10 top-0 left-0 w-full h-screen bg-black/50 flex justify-center items-center">
                                        <div className="bg-white w-96 rounded-xl h-56 overflow-hidden">
                                                <div className="bg-zinc-100 p-3 text-sm text-slate-600 px-4 flex justify-between">
                                                        <div>هشدار</div>
                                                        <button onClick={() => resetDeleteModal()}>
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className="size-5 text-zinc-500 hover:text-zinc-600" fill="currentColor">
                                                                        <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
                                                                </svg>
                                                        </button>
                                                </div>
                                                <div className="pt-4 px-6 font-bold text-sm mb-20">
                                                        آیا از حذف این مورد اطمینان دارید؟
                                                </div>
                                                <div className="px-4 flex gap-x-2">
                                                        <button onClick={() => resetDeleteModal()} className="bg-zinc-200 border hover:bg-zinc-300 border-gray-300 w-1/2 text-sm rounded-xl py-2 text-black">انصراف</button>
                                                        <button onClick={() => handleRemove()} className="bg-rose-500 hover:bg-rose-600 w-1/2 text-sm rounded-xl py-2 text-white">بله</button>
                                                </div>
                                        </div>
                                </div>
        
                        )
                }
        }

        const handleRemove = () => {
                deleteModal.func(deleteModal.data)
                resetDeleteModal()
        }

        const formatDate = (date) => {
                const expDate = date.split('-');
                const newDate = Jalali.convert(expDate[0],expDate[1],expDate[2]);

                return newDate.y + '/' + newDate.m + '/' + newDate.d;
        }

        return (
                <PublicContext.Provider value={{setIsLogin,setAlert,setDeleteModal,handleLogout,setActiveMenu,activeMenu,profile,permissions,formatDate}}>
                        {showAlert()}
                        {showConfirmDelete()}
                        {children}
                </PublicContext.Provider>
        )
}

export default PublicProvider
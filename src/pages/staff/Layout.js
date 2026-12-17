import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { PublicContext } from "../../components/provider/staff/PublicProvider"
import Autentication from "../../services/Autentication"
import Can from "../../components/Can"

const StaffLayout = ({children}) => {
        
        const navigate = useNavigate();
        const { setIsLogin, setActiveMenu, activeMenu, profile } = useContext(PublicContext);
        const [showProfile,setShowProfile] = useState(false);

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
                        <div className="bg-zinc-400 h-14 w-full flex justify-end p-1.5 px-4 relative shadow">
                                <div onClick={() => setShowProfile(prev => !prev)} className="bg-white cursor-pointer rounded size-11 text-sm flex items-center justify-center text-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="size-5"><path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z"/></svg>
                                </div>
                                {showProfile && <>
                                        <div className="absolute z-10 top-[3.2rem] left-5 w-72 py-4 rounded-xl bg-white shadow border">
                                                <div className="flex px-4 gap-x-4 border-b border-b-zinc-400 pb-4">
                                                        <div className=" border rounded-full size-16 border-black flex justify-center items-center">
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="size-7"><path d="M320 128a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM32 480l384 0c-1.2-79.7-66.2-144-146.3-144l-91.4 0c-80 0-145 64.3-146.3 144zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"/></svg>
                                                        </div>
                                                        <div>
                                                                <div className="font-bold text-start mb-2 text-lg">{profile?.name + ' ' + profile?.family}</div>
                                                                <div className="text-start text-sm text-slate-600 mb-3">{profile?.role}</div>
                                                                <div className="text-start text-sm text-slate-600">کد پرسنلی: {profile?.personal_code}</div>
                                                        </div>
                                                </div>
                                                <div className="w-full">
                                                        <button className="w-full flex items-center p-4 transition-all duration-500 hover:bg-zinc-100 gap-x-4">
                                                                <div className="flex justify-center items-center">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="size-5"><path d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464l349.5 0c-8.9-63.3-63.3-112-129-112l-91.4 0c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"/></svg>
                                                                </div>
                                                                <span className="text-inherit text-base">ویرایش پروفایل</span>
                                                        </button>
                                                        <button onClick={() => handleLogout()} className="w-full flex items-center p-4 transition-all duration-500 hover:bg-zinc-100 gap-x-4 hover:text-red-600">
                                                                <span>
                                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="size-5 text-inherit"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/></svg>
                                                                </span>
                                                                <span className="text-inherit text-base">خروج</span>
                                                        </button>
                                                </div>
                                        </div>
                                        <div onClick={() => setShowProfile(false)} className="fixed w-full h-full top-0 left-0"></div>
                                </>}
                        </div>
                        <div className="flex">
                                <div className="h-screen w-72 border-l">
                                        <Can permission={'read-person'}>
                                                <Link to={"/persons"} onClick={() => setActiveMenu('/persons')} className={activeMenu === '/persons' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/persons' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>اشخاص</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-product'}>
                                                <Link to={"/products"} onClick={() => setActiveMenu('/products')} className={activeMenu === '/products' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/products' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>انبار</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-factor'}>
                                                <Link to={"/factors"} onClick={() => setActiveMenu('/factors')} className={activeMenu === '/factors' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/factors' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>فاکتور</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-staff'}>
                                                <Link to={"/staffs"} onClick={() => setActiveMenu('/staffs')} className={activeMenu === '/staffs' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/staffs' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>کارکنان</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-role'}>
                                                <Link to={"/roles"} onClick={() => setActiveMenu('/roles')} className={activeMenu === '/roles' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/roles' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>نقش ها</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-document'}>
                                                <Link to={"/documents"} onClick={() => setActiveMenu('/documents')} className={activeMenu === '/documents' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/documents' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>سند</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-ledger'}>
                                                <Link to={"/ledgers"} onClick={() => setActiveMenu('/ledgers')} className={activeMenu === '/ledgers' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/ledgers' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>دریافت و پرداخت</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-account'}>
                                                <Link to={"/accounts"} onClick={() => setActiveMenu('/accounts')} className={activeMenu === '/accounts' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/accounts' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>حساب</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'read-reports'}>
                                                <Link to={"/reports"} onClick={() => setActiveMenu('/reports')} className={activeMenu === '/reports' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/reports' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>گزارشات</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'backup'}>
                                                <Link to={"/backup"} onClick={() => setActiveMenu('/backup')} className={activeMenu === '/backup' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/backup' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>پشتیان گیری</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'restore'}>
                                                <Link to={"/restore"} onClick={() => setActiveMenu('/restore')} className={activeMenu === '/restore' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/restore' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>بازیابی</span>
                                                </Link>
                                        </Can>
                                        <Can permission={'restore'}>
                                                <Link to={"/party-transactions"} onClick={() => setActiveMenu('/person-activity')} className={activeMenu === '/person-activity' ? "bg-gray-400 text-white "  + menuClass : menuClass }>
                                                        <div className={`${activeMenu === '/person-activity' ? "bg-white" : "bg-gray-400"} size-2`}></div>
                                                        <span>گردش حساب شخص</span>
                                                </Link>
                                        </Can>
                                </div>
                                <div className="bg-neutral-50/50 w-11/12 h-screen overflow-y-auto pb-5">
                                        {children}
                                </div>
                        </div>
                </>
        )
}

export default StaffLayout
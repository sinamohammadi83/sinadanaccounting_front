import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const Login = ({setIsLogin}) => {
        const [username,setUsername] = useState("");
        const [password,setPassword] = useState("");
        const [loading,setLoading] = useState(false);
        const navigate = useNavigate()



        const submitForm = () => {
                setLoading(true)
                axios.post(`${process.env.REACT_APP_IP_ADDRESS}/login`,{
                        username,
                        password
                },{
                        headers : {
                                Accept : "Application/json"
                        }
                }).then(data => {
                        setLoading(false)
                        localStorage.setItem("token",data.data.token)
                        setIsLogin(true)
                        navigate("/")
                }).catch(err => {
                        setLoading(false)
                        console.log(err);
                        
                })
        }

        return (
                <div className="w-full h-screen flex items-center justify-center">
                        <div className="w-72  shadow rounded p-4">
                                <div className="p-2 text-center mb-5">حسابداری سینا دانا</div>
                                <div className="mb-5">
                                        <label className="block mb-2 text-slate-600 text-sm">نام کاربری</label>
                                        <input type="text" onChange={(e) => setUsername(e.target.value)} className="border border-gray-300 px-2 text-sm shadow-sm outline-none h-8 rounded-md w-full" />
                                </div>
                                <div>
                                        <label className="block mb-2 text-slate-600 text-sm">رمز عبور</label>
                                        <input type="password" onChange={(e) => setPassword(e.target.value)} className="border border-gray-300 px-2 text-sm shadow-sm outline-none h-8 rounded-md w-full" />
                                </div>
                                <div className="flex justify-center pt-8">
                                        <button onClick={() => submitForm()} disabled={loading} className="bg-blue-700 disabled:bg-blue-300 hover:bg-blue-800 flex items-center gap-1 text-white text-sm rounded-md px-8 py-2">               
                                                {
                                                        loading ?
                                                        <>
                                                                <span>در حال ورود</span>
                                                                <svg class="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                                                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                </svg>
                                                        </>:
                                                        <>
                                                        <span className="mr-2">ورود</span>
                                                        <span>
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="text-white size-3">
                                                                        <path d="M512 256A256 256 0 1 0 0 256a256 256 0 1 0 512 0zM271 135c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-87 87 87 87c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0L167 273c-9.4-9.4-9.4-24.6 0-33.9L271 135z"/>
                                                                </svg>
                                                        </span>
                                                        </>
                                                }
                                        </button>
                                </div>
                        </div>
                </div>
        )
}

export default Login
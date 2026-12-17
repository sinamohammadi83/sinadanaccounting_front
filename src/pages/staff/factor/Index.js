import { Link } from "react-router-dom"
import StaffLayout from "../Layout"
import { useContext, useEffect, useState } from "react"
import PersonService from "../../../services/Person"
import { PublicContext } from "../../../components/provider/staff/PublicProvider"
import ProductService from "../../../services/Product"
import FactorService from "../../../services/Factor"
import Jalali from "jalali"
import Can from "../../../components/Can"
import Authorize from "../../../components/Authorize"

const IndexFactor = () => {

        const [factors,setFactors] = useState([])
        const { setAlert, setDeleteModal, handleLogout } = useContext(PublicContext) 
        const Factor = new FactorService()

        useEffect(() => {

                Factor.index()
                .then(d => {
                        setFactors(d.data.factors)
                })
                .catch(e => {
                        
                        if(e.response?.status === 401)
                                handleLogout()
                        
                        setAlert({
                                msg : e.message
                        })

                })
        },[])

        const removeFactor = (factorId) => {
                Factor.delete(factorId)
                .then(d => {
                        setAlert({
                                type: "success",
                                msg: d.data.msg,
                        });


                        setFactors(p => p.filter(i => i.id !== factorId))
                })
                .catch(e => {
                        if(e.response?.status === 401)
                                handleLogout()
                        setAlert({
                                msg : e.message
                        })

                })
        }

        const formatDate = (date) => {
                const expDate = date.split('-');
                const newDate = Jalali.convert(expDate[0],expDate[1],expDate[2]);

                return newDate.y + '/' + newDate.m + '/' + newDate.d;
        }

        const showTypeFactor = (type) => {
                if(type == 0)
                        return <span>فروش</span>
                else if(type == 1)
                        return <span>خرید</span>
                else if(type == 2)
                        return <span>بازگشت از فروش</span>
                else if(type == 3)
                        return <span>بازگشت از خرید</span>
        }

        return (
                <Authorize permission={"read-factor"}>
                        <StaffLayout>
                                <div className="p-10">
                                        <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500 flex justify-between">
                                                <div>فاکتور ها</div>
                                                <Can permission={"create-factor"}>
                                                        <Link to={"/factor/create"} className="font-bold text-xl text-white bg-lime-500 px-4 py-1 rounded-md">+</Link>
                                                </Can>
                                        </div>
                                        <div className="bg-white h-[30rem] shadow border rounded-lg">
                                                <div className=" w-full">
                                                        <div className="flex justify-between p-4 px-10 pl-20 text-sm text-slate-700 border-b border-b-gray-400">
                                                                <div className="flex w-11/12">
                                                                        <div className="w-10">#</div>
                                                                        <div className="w-32">عنوان</div>
                                                                        <div className="w-32">شخص</div>
                                                                        <div className="w-32">نوع</div>
                                                                        <div className="w-28">دسته بندی</div>
                                                                        <div className="w-36">هزینه پرداخت شده</div>
                                                                        <div className="w-28">هزینه کل</div>
                                                                        <div className="w-20">تاریخ</div>
                                                                        <div className="w-20">تاریخ سررسید</div>
                                                                </div>
                                                                <div>عملیات</div>
                                                        </div>
                                                        <div className="overflow-y-auto h-[26.5rem]">
                                                                {factors?.map(f => (
                                                                        <div key={f.id} className="flex justify-between items-center p-4 w-full pl-14 pr-10 text-sm last:border-b-0 text-slate-700 border-b border-b-gray-200">
                                                                                <div className="flex w-11/12 items-center">
                                                                                        <div className="w-10">{f.id}</div>
                                                                                        <div className="w-32">{f.title}</div>
                                                                                        <div className="w-32">{f.person?.first_name + ' ' + f.person?.last_name}</div>
                                                                                        <div className="w-32">{showTypeFactor(f.type)}</div>
                                                                                        <div className="w-28">{f.category?.title}</div>
                                                                                        <div className="w-36">{Number(f?.paid_price).toLocaleString()}</div>
                                                                                        <div className="w-28">{Number(f?.total_price).toLocaleString()}</div>
                                                                                        <div className="w-20">{formatDate(f?.date)}</div>
                                                                                        <div className="w-20 mr-1">{formatDate(f?.due_date)}</div>
                                                                                </div>
                                                                                <div className="flex gap-x-4">
                                                                                        <div>
                                                                                                <Can permission={"edit-factor"}>
                                                                                                        <Link to={`/factor/${f.id}`} className=" bg-purple-400 hover:bg-purple-500 hover:text-white rounded-full h-8 w-8 flex justify-center items-center">
                                                                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="size-4 text-inherit" fill="currentColor"><path d="M36.4 360.9L13.4 439 1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1L73 498.6l78.1-23c12.4-3.6 23.7-9.9 33.4-18.4c1.4-1.2 2.7-2.5 4-3.8L492.7 149.3c21.9-21.9 24.6-55.6 8.2-80.5c-2.3-3.5-5.1-6.9-8.2-10L453.3 19.3c-25-25-65.5-25-90.5 0L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4zm46 13.5c1.7-5.6 4.5-10.8 8.4-15.2c.6-.6 1.1-1.2 1.7-1.8L321 129 383 191 154.6 419.5c-4.7 4.7-10.6 8.2-17 10.1l-23.4 6.9L59.4 452.6l16.1-54.8 6.9-23.4z"/></svg>
                                                                                                        </Link>
                                                                                                </Can>
                                                                                        </div>
                                                                                        <div>
                                                                                                <Can permission={"delete-factor"}>        
                                                                                                        <button onClick={() => setDeleteModal({
                                                                                                                show : true,
                                                                                                                data : f.id,
                                                                                                                func : removeFactor
                                                                                                        })} className=" bg-red-400 hover:bg-red-500 hover:text-white rounded-full h-8 w-8 flex justify-center items-center">
                                                                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-4 text-inherit" fill="currentColor"><path d="M177.1 48l93.7 0c2.7 0 5.2 1.3 6.7 3.6l19 28.4-145 0 19-28.4c1.5-2.2 4-3.6 6.7-3.6zM354.2 80L317.5 24.9C307.1 9.4 289.6 0 270.9 0L177.1 0c-18.7 0-36.2 9.4-46.6 24.9L93.8 80 80.1 80 32 80l-8 0C10.7 80 0 90.7 0 104s10.7 24 24 24l11.6 0L59.6 452.7c2.5 33.4 30.3 59.3 63.8 59.3l201.1 0c33.5 0 61.3-25.9 63.8-59.3L412.4 128l11.6 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0-48.1 0-13.7 0zm10.1 48L340.5 449.2c-.6 8.4-7.6 14.8-16 14.8l-201.1 0c-8.4 0-15.3-6.5-16-14.8L83.7 128l280.6 0z"/></svg>                                                        
                                                                                                        </button>
                                                                                                </Can>
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                ))}
                                                        </div>
                                                </div>
                                        </div>
                                </div>
                        </StaffLayout>
                </Authorize>
        )
}

export default IndexFactor
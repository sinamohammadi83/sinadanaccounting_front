import { Link } from "react-router-dom"
import StaffLayout from "../Layout"
import { useContext, useEffect, useState } from "react"
import { PublicContext } from "../../../components/provider/staff/PublicProvider"
import Can from "../../../components/Can"
import Authorize from "../../../components/Authorize"
import LedgerService from "../../../services/Ledger"
import Jalali from "jalali"

const IndexLedger = () => {

        const [ledgers,setLedgers] = useState([])
        const { setAlert, setDeleteModal, handleLogout } = useContext(PublicContext) 
        const Ledger = new LedgerService()

        useEffect(() => {

                Ledger.index()
                .then(d => {
                        setLedgers(d.data.ledgers)
                })
                .catch(e => {
                        if(e.response?.status === 401)
                                handleLogout()
                        setAlert({
                                msg : e.message
                        })  
                })
        },[])

        const removePerson = (ledgerId) => {
                Ledger.delete(ledgerId)
                .then(d => {
                        setLedgers(p => p.filter(i => i.id !== ledgerId))
                })
                .catch(e => {
                        if(e.response?.status === 401)
                                handleLogout()
                        setAlert({
                                msg : e.message
                        })
                })
        }

        const showType = (type) => {
                if(type === 1)
                        return 'برداشت';
                else
                        return 'واریز';
                
        }

        const formatDate = (date) => {
                const expDate = date.split('-');
                const newDate = Jalali.convert(expDate[0],expDate[1],expDate[2]);

                return newDate.y + '/' + newDate.m + '/' + newDate.d;
        }

        return (
                <Authorize permission={"read-person"}>
                        <StaffLayout>
                                <div className="p-10">
                                        <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500 flex justify-between">
                                                <div>دریافت و پرداخت</div>
                                                <Can permission={"create-person"}>
                                                        <Link to={"/persons/create"} className="font-bold text-xl text-white bg-lime-500 px-4 py-1 rounded-md">+</Link>
                                                </Can>
                                        </div>
                                        <div className="bg-white">
                                                <div className="rounded-lg w-full h-[30rem] shadow border">
                                                        <div className="flex justify-between p-4 px-16 text-sm text-slate-700 border-b border-b-gray-400">
                                                                <div className="flex">
                                                                        <div className="w-20">#</div>
                                                                        <div className="w-56">هزینه</div>
                                                                        <div className="w-44">نوع</div>
                                                                        <div className="w-44">توضیحات</div>
                                                                        <div className="w-44">تاریخ</div>
                                                                </div>
                                                                <div>عملیات</div>
                                                        </div>
                                                        <div className="overflow-y-auto h-[26.5rem]">
                                                                {ledgers?.map(p => (
                                                                        <div className="flex justify-between items-center p-4 pl-11 px-16 text-sm text-slate-700 border-b border-b-gray-100">
                                                                                <div className="flex">
                                                                                        <div className="w-20">{p.id}</div>
                                                                                        <div className="w-56">{Number(p.amount).toLocaleString()}</div>
                                                                                        <div className="w-44">{showType(p.type)}</div>
                                                                                        <div className="w-44">{p.description}</div>
                                                                                        <div className="w-44">{formatDate(p.created_at)}</div>
                                                                                </div>
                                                                                <div className="flex gap-x-4">
                                                                                        <div>
                                                                                                <Can permission={"edit-person"}>
                                                                                                        <Link to={`/persons/${p.id}`} className=" bg-purple-400 rounded-full h-8 w-8 flex justify-center items-center">
                                                                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="size-4 text-white" fill=""><path d="M36.4 360.9L13.4 439 1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1L73 498.6l78.1-23c12.4-3.6 23.7-9.9 33.4-18.4c1.4-1.2 2.7-2.5 4-3.8L492.7 149.3c21.9-21.9 24.6-55.6 8.2-80.5c-2.3-3.5-5.1-6.9-8.2-10L453.3 19.3c-25-25-65.5-25-90.5 0L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4zm46 13.5c1.7-5.6 4.5-10.8 8.4-15.2c.6-.6 1.1-1.2 1.7-1.8L321 129 383 191 154.6 419.5c-4.7 4.7-10.6 8.2-17 10.1l-23.4 6.9L59.4 452.6l16.1-54.8 6.9-23.4z"/></svg>
                                                                                                        </Link>
                                                                                                </Can>
                                                                                        </div>
                                                                                        <div>
                                                                                                <Can permission={"delete-person"}>
                                                                                                        <button onClick={() => setDeleteModal({
                                                                                                                show : true,
                                                                                                                data : p.id,
                                                                                                                func : removePerson
                                                                                                        })} className=" bg-red-400 rounded-full h-8 w-8 flex justify-center items-center">
                                                                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-4 text-white" fill=""><path d="M177.1 48l93.7 0c2.7 0 5.2 1.3 6.7 3.6l19 28.4-145 0 19-28.4c1.5-2.2 4-3.6 6.7-3.6zM354.2 80L317.5 24.9C307.1 9.4 289.6 0 270.9 0L177.1 0c-18.7 0-36.2 9.4-46.6 24.9L93.8 80 80.1 80 32 80l-8 0C10.7 80 0 90.7 0 104s10.7 24 24 24l11.6 0L59.6 452.7c2.5 33.4 30.3 59.3 63.8 59.3l201.1 0c33.5 0 61.3-25.9 63.8-59.3L412.4 128l11.6 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0-48.1 0-13.7 0zm10.1 48L340.5 449.2c-.6 8.4-7.6 14.8-16 14.8l-201.1 0c-8.4 0-15.3-6.5-16-14.8L83.7 128l280.6 0z"/></svg>                                                        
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

export default IndexLedger
import axios from "axios"

class LedgerService {
        async create(ledger){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/ledgers`,ledger,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
        

        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/ledgers`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async update(ledger,ledgerId){
                return await axios.patch(`${process.env.REACT_APP_IP_ADDRESS}/branch/ledgers/${ledgerId}`,ledger,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async delete(ledgerId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/ledgers/${ledgerId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

}

export default LedgerService
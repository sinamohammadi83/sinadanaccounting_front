import axios from "axios"

class AccountService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/accounts`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(account){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/accounts`,account,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(accountId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/accounts/${accountId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(accountId,account){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/accounts/${accountId}`,{...account,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(accountId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/accounts/${accountId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

}

export default AccountService
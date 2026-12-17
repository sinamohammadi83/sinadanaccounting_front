import axios from "axios"

class PartyTransactionService {
        async create(partyTransaction){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/party-transactions`,partyTransaction,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
        

        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/party-transactions`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async show(personId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/party-transactions/${personId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async update(partyTransaction,partyTransactionId){
                return await axios.patch(`${process.env.REACT_APP_IP_ADDRESS}/branch/party-transactions/${partyTransactionId}`,partyTransaction,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async delete(partyTransactionId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/party-transactions/${partyTransactionId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

}

export default PartyTransactionService
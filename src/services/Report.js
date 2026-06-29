import axios from "axios"

class ReportService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/reports`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async filter(from,to){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/reports/filter?from=${from}&to=${to}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        
}

export default ReportService
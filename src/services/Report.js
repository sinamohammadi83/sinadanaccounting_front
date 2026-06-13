import axios from "axios"

class ReportService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/reports`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        
}

export default ReportService
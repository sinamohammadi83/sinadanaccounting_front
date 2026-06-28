import axios from "axios"

class BackupService {


        async create(){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/backup/admin`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                        }
                })
        }

        async restore(file){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/restore/admin`,{...file},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }


}

export default BackupService
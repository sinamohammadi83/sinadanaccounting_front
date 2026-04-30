import axios from "axios"

class ProfileService {
        
        async show(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/profile`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async getPermissions(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/get-permissions`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }
}

export default ProfileService
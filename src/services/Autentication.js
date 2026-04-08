import axios from "axios";

class Autentication {
        async check(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/login-check`,{
                        headers : {
                                Authorization : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async logout(){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/logout`,{
                        headers : {
                                Accept : "Application/json",
                                Authorization : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default Autentication
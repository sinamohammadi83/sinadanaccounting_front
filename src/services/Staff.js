import axios from "axios"

class StaffService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/staffs`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(staff){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/staffs`,staff,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(staffId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/staffs/${staffId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(staffId,staff){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/staffs/${staffId}`,{...staff,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(staffId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/staffs/${staffId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async getPermissions(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/permissions`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default StaffService
import axios from "axios"

class RoleService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/roles`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(role){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/roles`,role,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(roleId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/roles/${roleId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(roleId,role){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/roles/${roleId}`,{...role,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(roleId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/roles/${roleId}`,{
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

export default RoleService
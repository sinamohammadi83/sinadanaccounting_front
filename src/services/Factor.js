import axios from "axios"

class FactorService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/factors`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(factor){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/factors`,factor,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(factorId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/factors/${factorId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(factorId,factor){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/factors/${factorId}`,{...factor,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(factorId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/factors/${factorId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async getPersons(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
        
        async getCategories(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/categories`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async findProduct(name){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/products/search?q=${name}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        
        async getStorages(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/storages`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default FactorService
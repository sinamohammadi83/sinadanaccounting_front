import axios from "axios"

class ProductService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/products`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(product){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/products`,product,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(productId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/products/${productId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(productId,product){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/products/${productId}`,{...product,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(productId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/products/${productId}`,{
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
        
        async getCategories(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/categories`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default ProductService
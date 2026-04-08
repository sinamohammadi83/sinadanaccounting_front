import axios from "axios"

class ProductService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/products`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default ProductService
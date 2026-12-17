import axios from "axios"

class PersonService {
        async create(person){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons`,person,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
        

        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async getPerson(personId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons/${personId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async update(person,personId){
                return await axios.patch(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons/${personId}`,person,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async delete(personId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons/${personId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async getProvinces(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/provinces`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async getCities(provinceId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/province/${provinceId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async search(q){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/persons/search?q=${q}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }
}

export default PersonService
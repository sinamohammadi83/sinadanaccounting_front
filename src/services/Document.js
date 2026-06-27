import axios from "axios"

class DocumentService {
        async index(){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/documents`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

        async create(document){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/documents`,document,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async show(documentId){
                return await axios.get(`${process.env.REACT_APP_IP_ADDRESS}/branch/documents/${documentId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async update(documentId,document){
                return await axios.post(`${process.env.REACT_APP_IP_ADDRESS}/branch/documents/${documentId}`,{...document,"_method" : "patch"},{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`,
                                "Content-Type" : "multipart/form-data"
                        }
                })
        }

        async delete(documentId){
                return await axios.delete(`${process.env.REACT_APP_IP_ADDRESS}/branch/documents/${documentId}`,{
                        headers : {
                                Authorization  : `Bearer ${localStorage.getItem("token")}`
                        }
                })
        }

}

export default DocumentService
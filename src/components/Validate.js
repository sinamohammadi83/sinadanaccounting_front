import { type } from "@testing-library/user-event/dist/type";

const Validate = (element,conditions,fieldName = "") => {
        
        
        let response = "";
        
        
                for(let c of conditions) {          
                        
                        if(c == "required" && element.length === 0){
                                response=" فیلد " + fieldName + " الزامی است"
                                break;
                                
                        }
                        else if (c.split(":") && !conditions.includes("integer")) {
                                if(c.split(":")[0] == "min" && element.length < c.split(":")[1]){
                                        response=fieldName + " نباید کمتر از " + c.split(":")[1] + " کارکتر باشد";
                                        break;
                                }
                                                
                                else if(c.split(":")[0] == "max" && element.length > c.split(":")[1]){
                                        response=fieldName + " نباید بیشتر از " + c.split(":")[1] + " کارکتر باشد";
                                        break;
                                }
                        }else if(c.split(":")[1] && conditions.includes("integer")){
                               if(c.split(":")[0] == "min" && Number(element) < Number(c.split(":")[1])){
                                        response=fieldName + " نباید کوچکتر از " + c.split(":")[1] + "  باشد";
                                        break;
                               }else if(c.split(":")[0] == "max" && Number(element) > Number(c.split(":")[1])){
                                        response=fieldName + " نباید بزرگ تر از " + c.split(":")[1] + " باشد";
                                        break;
                               }
                        }
                }


        return response;
        
}

export default Validate

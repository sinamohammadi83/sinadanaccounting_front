import { useContext } from "react"
import { PublicContext } from "./provider/staff/PublicProvider"

const Can = ({permission,children}) => {
        const { permissions } = useContext(PublicContext);
        
        if(permissions.find(p => p.permission === permission))
                return (
                        {...children}
                );

};

export default Can;
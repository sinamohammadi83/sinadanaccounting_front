import { useContext } from "react"
import { PublicContext } from "./provider/staff/PublicProvider"

const Authorize = ({permission,children}) => {
        const { permissions } = useContext(PublicContext);
        
        if(permissions.find(p => p.permission === permission))
                return (
                        {...children}
                );
        else
                return <>
                        <div className="flex justify-center items-center h-screen w-full text-xl font-bold">
                                This action is unautorize - 403
                        </div>
                </>

};

export default Authorize;
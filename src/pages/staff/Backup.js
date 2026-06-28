import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackupService from "../../services/Backup";
import { PublicContext } from "../../components/provider/staff/PublicProvider";
import Authorize from "../../components/Authorize";
import StaffLayout from "./Layout";

const Backup = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);

  const [file, setFile] = useState('');

        const [errors,setErrors] = useState({});
  const navigate = useNavigate()

  const Backup = new BackupService();

  useEffect(() => {
  }, []);

  const submitForm = async () => {
    setErrors({});
    
    Backup.create()
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

      })
      .catch((e) => {
        if (e.response?.status === 422) {
          setAlert({
            type: "error",
            msg: "خطایی در فرم وجود دارد",
          });

          setErrors(e.response.data.errors);
        }

        if(e.response?.status === 401)
          handleLogout()
        setAlert({
                msg : e.message
        })
      });
  };

  return (
    <Authorize permission={"create-role"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">پشتیبان گیری اطلاعات</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              
              
            </div>
          </div>
          <div className="flex justify-end my-10">
            <button
              onClick={submitForm}
              className="bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2 text-white shadow-lg"
            >
                پشتیبان گیری
            </button>
          </div>
          </div>
      </StaffLayout>
    </Authorize>
  );
};

export default Backup;

import { useContext, useEffect, useState } from "react";
import RoleService from "../../../services/Role";
import Autentication from "../../../services/Autentication";
import { useNavigate, useParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Authorize from "../../../components/Authorize";

const EditRole = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);
        const { roleId } = useParams(); 
  const [title, setTitle] = useState("");
  const [roleID,setRoleID] = useState(0);
  const [permissions, setPermissions] = useState([]);
  const [permissionIds, setPermissionIds] = useState([]);
        const [errors,setErrors] = useState({});
  const navigate = useNavigate()

  const Role = new RoleService();

  useEffect(() => {
        Role.show(roleId)
      .then((d) => {
        const role = d.data.role
        setRoleID(role.id);
        setTitle(role.title);
        setPermissionIds(role.permissions.map(p => p.id));
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });
    Role.getPermissions()
      .then((d) => {
        setPermissions(d.data.permissions);
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });
  }, []);

  const submitForm = async () => {
    setErrors({});
    const roleData = {
        title,
        permission : permissionIds
    };

    Role.update(roleID,roleData)
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

        navigate("/roles")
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

  const checkPermission = (pId) => {
        setPermissionIds(prev => {
                const permissionsExists = prev.find(p => p === pId);
                
               return   permissionsExists ? prev.filter(p => p !== pId) : [...prev,pId]
        })
  }

  return (
    <Authorize permission={"edit-role"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش نقش</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">عنوان نقش</div>
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  defaultValue={title}
                  className={`${errors.title ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.title}
                </div>
              </div>
              
            </div>
            <div className="w-full grid grid-cols-10 gap-4">
                  {permissions?.map(p => (
                          <>
                                  <div className="flex gap-x-2 items-center">
                                          <input type="checkbox" defaultChecked={permissionIds.find(pId => pId === p.id)} onClick={() => checkPermission(p.id)}/>
                                          <span className="text-sm whitespace-nowrap">{p.title}</span>
                                  </div>
                          </>
                  ))}
            </div>
          </div>
          <div className="flex justify-end my-10">
            <button
              onClick={submitForm}
              className="bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2 text-white shadow-lg"
            >
              ثبت اطلاعات
            </button>
          </div>
          </div>
      </StaffLayout>
    </Authorize>
  );
};

export default EditRole;

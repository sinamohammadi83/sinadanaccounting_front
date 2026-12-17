import { useContext, useEffect, useState } from "react";
import RoleService from "../../../services/Role";
import Autentication from "../../../services/Autentication";
import { useNavigate, useParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Authorize from "../../../components/Authorize";
import AccountService from "../../../services/Account";

const EditAccount = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);

  const [name, setName] = useState('');
  const [code, setCode] = useState();
  const [type, setType] = useState('asset');
    const [errors,setErrors] = useState({});
        const { accountId } = useParams();
    
  const navigate = useNavigate()

  const Account = new AccountService();

  useEffect(() => {
        Account.show(accountId)
        .then((d) => {
                const account = d.data.account
                setName(account.name);
                setType(account.type);
                setCode(account.code);
        })
        .catch((e) => {
                if(e.response?.status === 401)
                handleLogout()
        });

  }, []);

  const submitForm = async () => {
    setErrors({});
    const accountData = {
        name,
        type,
        code
    };

    Account.update(accountId,accountData)
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

        navigate("/accounts")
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
    <Authorize permission={"edit-role"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش حساب</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">نام</div>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  defaultValue={name}
                  className={`${errors.name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.name}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">نوع</div>
                <select
                  onChange={(e) => setType(e.target.value)}
                  type="text"
                  defaultValue={type}
                  key={type}
                  className={`${errors.type ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                    <option value={'asset'}>دارایی</option>
                    <option value={'liability'}>بدهی</option>
                    <option value={'revenue'}>درآمد</option>
                    <option value={'expense'}>هزینه</option>
                    <option value={'equity'}>سرمایه</option>
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.type}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">کد</div>
                <input
                  onChange={(e) => setCode(e.target.value)}
                  type="text"
                  defaultValue={code}
                  className={`${errors.code ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.code}
                </div>
              </div>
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

export default EditAccount;

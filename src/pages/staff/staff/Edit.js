import { useContext, useEffect, useState } from "react";
import StaffService from "../../../services/Staff";
import Autentication from "../../../services/Autentication";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Authorize from "../../../components/Authorize";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import RoleService from "../../../services/Role";



const EditStaff = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);

  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [mobile, setMobile] = useState("");
  const [roles, setRoles] = useState([]);
  const [nationalCode, setNationalCode] = useState("");
  const [education, setEducation] = useState("");
  const [roleId, setRoleId] = useState(0);
  const [role, setRole] = useState([]);
  const [fatherName, setFatherName] = useState([]);
  const [address, setAddress] = useState([]);
  const [errors,setErrors] = useState({})
  const navigate = useNavigate();
  const Staff = new StaffService();
  const { staffId } = useParams()

  useEffect(() => {
    const Role = new RoleService();

    Role.index()
    .then(d => setRoles(d.data.roles))
    .catch((e) => {
      
        if(e.response?.status === 401)
          handleLogout()

        setAlert({
          type: "error",
          msg: e.message,
        });
      });
      Staff.show(staffId)
      .then(d => {
                const staff = d.data.staff;
                setName(staff.name);
                setFamily(staff.family);
                setNationalCode(staff.national_code);
                setMobile(staff.mobile);
                setEducation(staff.education);
                setRole(staff.role);
                setFatherName(staff.father_name);
                setAddress(staff.address);
                setRoleId(d.data.role_id);
      })
      .catch((e) => {
      
        if(e.response?.status === 401)
          handleLogout()

        setAlert({
          type: "error",
          msg: e.message,
        });
      });
  }, []);

  const submitForm = async () => {
    setErrors({});
    const staffData = {
      name,
      family,
      mobile,
      national_code : nationalCode,
      education,
      role,
      address,
      father_name : fatherName,
      role_id : roleId
    };


    Staff.update(staffId,staffData)
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

        navigate("/staffs")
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
          type: "error",
          msg: e.message,
        });
      });
  };

    return (
      <Authorize permission={"create-person"}>
        <StaffLayout>
          <div className=" p-10">
            <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش کارمند</div>
            <div className="min-h-[26rem]">
              <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">نام</div>
                  <input
                    defaultValue={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className={`${errors.name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.name}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    نام خانوادگی
                  </div>
                  <input
                        defaultValue={family}
                    onChange={(e) => setFamily(e.target.value)}
                    type="text"
                    className={`${errors.family ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.family}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    کد ملی
                  </div>
                  <input
                        defaultValue={nationalCode}
                    onChange={(e) => setNationalCode(e.target.value)}
                    type="text"
                    className={`${errors.national_code ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.national_code}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    موبایل
                  </div>
                  <input
                        defaultValue={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    type="text"
                    className={`${errors.mobile ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.mobile}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    تحصیلات
                  </div>
                  <select
                        defaultValue={education}
                        key={education}
                    onChange={(e) => setEducation(e.target.value)}
                    type="text"
                    className={`${errors.education ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  >
                    <option value="دیپلم" key="">دیپلم</option>
                    <option value="لیسانس" key="">لیسانس</option>
                    <option value="فوق لیسانس" key="">فوق لیسانس</option>
                    <option value="دکترا" key="">دکترا</option>
                  </select>
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.education}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    سمت
                  </div>
                  <input
                        defaultValue={role}
                    onChange={(e) => setRole(e.target.value)}
                    type="text"
                    className={`${errors.role ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.role}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    نام پدر
                  </div>
                  <input
                        defaultValue={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    type="text"
                    className={`${errors.father_name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.father_name}
                  </div>
                </div>
                 <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    آدرس
                  </div>
                  <input
                        defaultValue={address}
                    onChange={(e) => setAddress(e.target.value)}
                    type="text"
                    className={`${errors.address ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  />
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.address}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-slate-600 font-bold">
                    نقش
                  </div>
                  <select
                        defaultValue={roleId}
                        key={roles}
                    onChange={(e) => setRoleId(e.target.value)}
                    type="text"
                    className={`${errors.role_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  >
                    <option value="" key=""></option>
                    {roles?.map(r => (
                      <option value={r.id} key={r.id}>{r.title}</option>
                    ))}
                  </select>
                  <div className="text-red-500 font-bold mt-2 text-sm">
                    {errors.role_id}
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

export default EditStaff;

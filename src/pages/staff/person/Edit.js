import { useContext, useEffect, useState } from "react";
import PersonService from "../../../services/Person";
import Autentication from "../../../services/Autentication";
import { useNavigate, useParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Authorize from "../../../components/Authorize";

const EditPerson = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);
        const { personId } = useParams()
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [nickname, setNickName] = useState("");
  const [type, setType] = useState(1);
  const [community, setCommunity] = useState("");
  const [mobile, setMobile] = useState("");
  const [tel, setTel] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [provinceId, setProvinceId] = useState([]);
  const [cityId, setCityId] = useState([]);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate()

  useEffect(() => {
    const Person = new PersonService();

    Person.getProvinces()
      .then((d) => {
        setProvinces(d.data.provinces);
      })
      .catch((e) => {});
        Person.getPerson(personId)
      .then((d) => {
        const person = d.data.person
        setTitle(person.title);
        setName(person.first_name);
        setFamily(person.last_name);
        setNickName(person.nick_name);
        setCommunity(person.community);
        setType(person.type);
        setMobile(person.mobile);
        setTel(person.tel);
        setPostalCode(person.postal_code);
        setEmail(person.email);
        setWebsite(person.website);
        setAddress(person.address);
        setProvinceId(person.province_id);
        setCityId(person.city_id);
        loadCities(person.province_id)
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });
  }, []);

  const submitForm = async () => {
    setErrors({});
    const personData = {
      title,
      first_name: name,
      last_name: family,
      nick_name: nickname,
      community,
      type,
      mobile,
      tel,
      postal_code: postalCode,
      email,
      website,
      address,
      province_id: provinceId,
      city_id: cityId,
    };

    const Person = new PersonService();

    Person.update(personData,personId)
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

        navigate("/persons")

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

  const loadCities = (provinceId) => {
    if (provinceId > 0) {
      const Person = new PersonService();

      Person.getCities(provinceId)
        .then((d) => {
          setCities(d.data.cities);
        })
        .catch((e) => {
          if(e.response?.status === 401)
            handleLogout()

            
        });
    }
  };

  return (
    <Authorize permission={"edit-person"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش شخص</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">نام</div>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  className={`${errors.first_name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  defaultValue={name}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.first_name}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">
                  نام خانوادگی
                </div>
                <input
                  onChange={(e) => setFamily(e.target.value)}
                  type="text"
                  className={`${errors.last_name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  defaultValue={family}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.last_name}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">شرکت</div>
                <input
                  onChange={(e) => setCommunity(e.target.value)}
                  type="text"
                  className={`${errors.community ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                  defaultValue={community}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.community}
                </div>
              </div>
            <div className="">
              <div className="mb-2">
                <span className=" text-sm text-slate-600 font-bold">نوع</span>
                <span className="text-red-500">*</span>
              </div>
              <select
                  defaultValue={type}
                  onChange={(e) => setCityId(e.target.value)}
                  type="text"
                  className={`${errors.type ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="1" key="">مشتری</option>
                  <option value="2" key="">تامین کننده</option>
                  <option value="3" key="">سهام دار</option>
                  <option value="4" key="">کارمند</option>
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.type}
                </div>
            </div>
              <div>
                <div className="mb-2">
                  <span className=" text-sm text-slate-600 font-bold">موبایل</span>
                  <span className="text-red-500">*</span>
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
                <div className="mb-3 text-sm text-slate-600 font-bold">
                  تلفن ثابت
                </div>
                <input
                  defaultValue={tel}
                  onChange={(e) => setTel(e.target.value)}
                  type="text"
                  className={`${errors.tel ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.tel}
                </div>
              </div>
              <div>
                <div className="mb-2">
                  <span className=" text-sm text-slate-600 font-bold">کدپستی</span>
                  <span className="text-red-500">*</span>
                </div>
                <input
                  defaultValue={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  type="text"
                  className={`${errors.postal_code ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.postal_code}
                </div>
              </div>
              <div>
                <div className="mb-3 text-sm text-slate-600 font-bold">ایمیل</div>
                <input
                  defaultValue={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  className={`${errors.email ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.email}
                </div>
              </div>
              <div>
                <div className="mb-3 text-sm text-slate-600 font-bold">وبسایت</div>
                <input
                  defaultValue={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  type="text"
                  className={`${errors.website ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.website}
                </div>
              </div>
              <div className="w-full">
                <div className="mb-2">
                  <span className=" text-sm text-slate-600 font-bold">استان</span>
                  <span className="text-red-500">*</span>
                </div>
                <select
                  defaultValue={provinceId}
                  key={provinceId}
                  onChange={(e) => {
                    setProvinceId(e.target.value);
                    loadCities(e.target.value);
                  }}
                  type="text"
                  className={`${errors.province_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key=""></option>
                  {provinces.map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.province_id}
                </div>
              </div>
              <div className="w-full">
                <div className="mb-2">
                  <span className=" text-sm text-slate-600 font-bold">شهر</span>
                  <span className="text-red-500">*</span>
                </div>           
                <select
                  defaultValue={cityId}
                  key={cities}
                  onChange={(e) => setCityId(e.target.value)}
                  type="text"
                  className={`${errors.city_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key=""></option>
                  {cities.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.city_id}
                </div>
              </div>
              <div>
                <div className="mb-3 text-sm text-slate-600 font-bold">آدرس</div>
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

export default EditPerson;

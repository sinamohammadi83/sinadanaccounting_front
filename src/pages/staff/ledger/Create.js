import { useContext, useEffect, useReducer, useRef, useState } from "react";
import RoleService from "../../../services/Role";
import Autentication from "../../../services/Autentication";
import { useNavigate } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Authorize from "../../../components/Authorize";
import AccountService from "../../../services/Account";
import PersonService from "../../../services/Person";
import LedgerService from "../../../services/Ledger";

const CreateLedger = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);
  const personRef = useRef();
  const [personId, setPersonId] = useState(0);
  const [bankId, setBankId] = useState('');
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState(1);
  const [persons, setPersons] = useState([]);
  const [errors,setErrors] = useState({});
  const [showSearchResult,setShowSearchResult] = useState(false);
  const navigate = useNavigate()

  const Person = new PersonService();
  const Ledger = new LedgerService();
  useEffect(() => {

  }, []);

  const submitForm = async () => {
    setErrors({});
    const accountData = {
        person_id : personId,
        bank_id : bankId,
        amount,
        type
    };

    Ledger.create(accountData)
      .then((d) => {
        setAlert({
          type: "success",
          msg: d.data.msg,
        });

        navigate("/ledgers")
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

  const search = (q) => {


      if(q.length > 0){
        setShowSearchResult(true)
        Person.search(q)
        .then(d => {
                setPersons(d.data.persons)
        })
      }
  }

  return (
    <Authorize permission={"create-account"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">عملیات دریافت</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div className="relative">
                <div className="mb-2 text-sm text-slate-600 font-bold">پرداخت کننده</div>
                <input type="text" ref={personRef} onKeyUp={(e) => search(e.currentTarget.value)} className={`${errors.name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}/>
                {showSearchResult ?
                  <div className="w-full absolute divide-y overflow-hidden top-20 shadow border-gray-300 bg-white border rounded-lg h-44">
                      {persons.map(p => (
                        <button onClick={() => {
                          personRef.current.value = p.first_name+ ' '+ p.last_name
                          setPersonId(p.id)
                          setPersons([]);
                          setShowSearchResult(false)
                        }} className="w-full block px-4 py-2 hover:bg-gray-100 text-right">{p.first_name} {p.last_name}</button>
                      ))}
                  </div>
                : ''}
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.name}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">مبلغ</div>
                <input
                  onChange={(e) => {
                        setAmount(e.target.value.split(',').join(''))
                        e.target.value = Number(e.target.value.split(',').join(''))?.toLocaleString()
                        }}
                  type="text"
                  className={`${errors.name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.type}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">کد بانک</div>
                <input
                  onChange={(e) => setBankId(e.target.value)}
                  type="text"
                  className={`${errors.code ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.code}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">نوع عملیات</div>
                <select
                        key={persons}
                        onChange={(e) => setType(e.target.value)}
                        className={`${errors.name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                        <option value="1">دریافت</option>
                        <option value="0">پرداخت</option>
                        
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.name}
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

export default CreateLedger;

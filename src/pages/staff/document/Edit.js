import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Validate, { hasError } from "../../../components/Validate";
import AccountService from "../../../services/Account";
import DocumentService from "../../../services/Document";
import Authorize from "../../../components/Authorize";

const EditDocument = () => {
  const { setAlert, setIsLogin, handleLogout, setDeleteModal } = useContext(PublicContext);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [type, setType] = useState(0);
  const [status, setStatus] = useState(0);
  const [errors,setErrors] = useState({
    title : '',
    date : '',
    due_date : '',
    paid_price : '',
    person_id : '',
    category_id : ''
  })
  const navigate = useNavigate()
  const [accounts,setAccounts] = useState([])
  const [documentRows,setDocumentRows] = useState([])
  const [showAccounts,setShowAccounts] = useState(false)
  const Account = new AccountService();
  const Document = new DocumentService();
  const { documentId } = useParams();


  useEffect(() => {

    Account.index()
      .then((d) => {
        setAccounts(d.data.accounts);        
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });

    Document.show(documentId)
      .then((d) => {
        const document = d.data.document;
        setTitle(document.title);   
        setType(document.type);   
        setStatus(document.status);   
        setDate(document.date);   
        setDueDate(document.due_date);   
        setDocumentRows(document.document_rows);    
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });
    
  }, []);


  const submitForm = async () => {
    setErrors({
      title : '',
      date : '',
      due_date : '',
      paid_price : '',
      person_id : '',
      category_id : '',
    });

            
      
      const documentData = {
        title,
        type,
        status,
        date,
        due_date : dueDate,
        document_rows : documentRows
      };


      Document.update(documentId,documentData)
        .then((d) => {
          setAlert({
            type: "success",
            msg: d.data.msg,
          });

          navigate("/documents")
        })
        .catch((e) => {
          if(e.response?.status === 401)
            handleLogout()
          if (e.response?.status === 422) {
            setAlert({
              type: "error",
              msg: "خطایی در فرم وجود دارد",
            });

            setErrors(e.response.data.errors);
          }else{
            setAlert({
              type: "error",
              msg: e.message?? e.response.message,
            });

          }
        });
      
  };

  const addDocument = () => {
    
    const newData = {
      id : documentRows.length + 1,
      account_id : 0,
      account_name : '',
      account_code : '',
      description : '',
      debtor : 0,
      creditor : 0,
    }

    setDocumentRows(prev => ([...prev,newData]))
  }

  const removeDocument = (drId) => {
    setDocumentRows(prev => prev.filter(dr => dr.id !== drId))
  }

  const findDocument = () => {

  }

  const setValue = (value,fieldName,drId) => {
    setDocumentRows(prev => prev.map(dr => dr.id === drId ? {...dr,[fieldName] : value} : dr))
  }

  const selectAccount = (dr,a) => {
    const newData = {
      account_id : a.id,
      account_name : a.name,
      account_code : a.code
    }
    
    setDocumentRows(prev => prev.map(d => d.id === dr.id ? {...d,...newData} : d))
  }

  return (
    <Authorize permission={"create-document"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش سند</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">عنوان</div>
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  defaultValue={title}
                  className={`${errors?.title ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.title}
                </div>
              </div>
               <div className="w-full">
                <div className="mb-1">
                  <span className=" text-sm text-slate-600 font-bold">نوع</span>
                </div>
                <select
                  onChange={(e) => setType(e.target.value)}
                  type="text"
                    defaultValue={type}
                  className={`${errors?.type ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key="">فروش</option>
                  <option value="1" key="">خرید</option>
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.type}
                </div>
              </div>
              <div className="w-full">
                <div className="mb-1">
                  <span className=" text-sm text-slate-600 font-bold">وضعیت</span>
                </div>
                <select
                  onChange={(e) => setStatus(e.target.value)}
                  type="text"
                    defaultValue={status}
                  className={`${errors?.type ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option key="">انتخاب وضعیت</option>
                  <option selected value="0">تایید نشده</option>
                  <option value="1">تایید شده</option>
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.type}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">تاریخ</div>
                <input
                  onChange={(e) => setDate(e.target.value)}
                  type="text"
                    defaultValue={date}
                  className={`${errors?.date ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.date}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">تاریخ سر رسید</div>
                <input
                  onChange={(e) => setDueDate(e.target.value)}
                  type="text"
                    defaultValue={dueDate}
                  className={`${errors?.due_date ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.due_date}
                </div>
              </div>
            
            </div>
          </div>
          <div className="bg-white w-full min-h-56 rounded shadow border">
                  <div className="flex border-b border-b-gray-400 text-sm font-bold text-slate-600">
                    <div className="w-10 h-10 border-l flex justify-center items-center">#</div>
                    <div className="w-32 h-10 border-l flex justify-center items-center">کد حساب</div>
                    <div className="w-72 h-10 border-l flex justify-center items-center">نام حساب</div>
                    <div className="w-72 h-10 border-l flex justify-center items-center">طرف حساب</div>
                    <div className="w-72 h-10 border-l flex justify-center items-center">توضیحات</div>
                    <div className="w-36 h-10 border-l flex justify-center items-center">مبلغ</div>
                    <div className="w-36 h-10 border-l flex justify-center items-center">جهت</div>
                    <div className="w-36 h-10 flex justify-center items-center">عملیات</div>
                  </div>
                  {documentRows?.map((dr,i) => (
                      <div key={dr.id} className="flex border-b border-b-gray-200 text-sm text-slate-800">
                                    
                                    {console.log(dr)
                                    }<div className="w-10 h-10 border-l flex justify-center items-center">{dr.id}</div>
                                    <div className="w-32 h-10 border-l flex justify-center items-center"><input type="text" value={dr.account_code} onChange={(e) => setValue(e.target.value,'account_code',dr.id)} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-72 h-10 border-l flex justify-center items-center relative">
                                      <input type="text" key={dr.account_name} defaultValue={dr.account_name} onClick={() => setShowAccounts(true)} onChange={(e) => findDocument(e.target.value)} className="w-full h-full px-4 outline-none" />
                                      {showAccounts && <div className="absolute w-72 top-10 right-0 h-56 shadow-lg border bg-white rounded-md">
                                        {accounts?.map(a => (
                                          <button key={a.id} onClick={() => {
                                            setShowAccounts(false)
                                            selectAccount(dr,a)
                                          }} title={a.name} className="w-full h-10 truncate font-bold flex justify-start items-center p-4 border-b last:border-b-0 hover:bg-gray-100 transition-all duration-500">
                                            {a.name}
                                          </button>
                                        ))}
                                      </div>}
                                    </div>
                                    <div className="w-72 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => setValue(e.target.value,'detail_account_name',dr.id)} defaultValue={dr.detail_account?.name} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-72 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => setValue(e.target.value,'description',dr.id)} defaultValue={dr.description} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center"><input type="text"  onChange={(e) => {
                                      setValue(e.target.value.split(',').join(''),'acmount',dr.id)
                                      e.target.value = Number(e.target.value.split(',').join(''))?.toLocaleString()
                                      }} defaultValue={Number(dr.amount)?.toLocaleString('')} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => {
                                      setValue(e.target.value.split(',').join(''),'direction',dr.id)
                                      e.target.value = Number(e.target.value?.split(',').join(''))?.toLocaleString()
                                      }} defaultValue={dr.direction === 'creditor' ? 'بستانکار' : 'بدهکار' } className="w-full h-full text-center outline-none" /></div>
                                   
                                    <div className="w-36 h-10 flex justify-center items-center">
                                      <button onClick={() => setDeleteModal({
                                              show : true,
                                              data : dr.id,
                                              func : removeDocument
                                      })} className=" bg-red-400 hover:bg-red-500 hover:text-white rounded-full h-8 w-8 flex justify-center items-center">
                                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-4 text-inherit" fill="currentColor"><path d="M177.1 48l93.7 0c2.7 0 5.2 1.3 6.7 3.6l19 28.4-145 0 19-28.4c1.5-2.2 4-3.6 6.7-3.6zM354.2 80L317.5 24.9C307.1 9.4 289.6 0 270.9 0L177.1 0c-18.7 0-36.2 9.4-46.6 24.9L93.8 80 80.1 80 32 80l-8 0C10.7 80 0 90.7 0 104s10.7 24 24 24l11.6 0L59.6 452.7c2.5 33.4 30.3 59.3 63.8 59.3l201.1 0c33.5 0 61.3-25.9 63.8-59.3L412.4 128l11.6 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0-48.1 0-13.7 0zm10.1 48L340.5 449.2c-.6 8.4-7.6 14.8-16 14.8l-201.1 0c-8.4 0-15.3-6.5-16-14.8L83.7 128l280.6 0z"/></svg>                                                        
                                      </button>
                                    </div>
                    </div>
                  ))}
                  <button onClick={() => addDocument()} className="bg-white shadow border text-sm w-full h-10">
                      افزودن سطر سند
                  </button>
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

export default EditDocument;

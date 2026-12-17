import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import Validate, { hasError } from "../../../components/Validate";
import FactorService from "../../../services/Factor";
import Authorize from "../../../components/Authorize";

const EditFactor = () => {
  const { setAlert, setIsLogin, handleLogout, setDeleteModal, formatDate } = useContext(PublicContext);

  const { factorId } = useParams();
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [paidPrice, setPaidPrice] = useState(0);
  const [personId, setPersonId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [persons,setPersons] = useState([]);
  const [categories,setCategories] = useState([]);
  const [errors,setErrors] = useState({
    title : '',
    date : '',
    due_date : '',
    paid_price : '',
    person_id : '',
    category_id : ''
  });
  const navigate = useNavigate();
  const [factorProducts,setFactorProducts] = useState([]);
  const [products,setProducts] = useState([]);
  const [type,setType] = useState(0);
  const [showProducts,setShowProducts] = useState(false);
  const Factor = new FactorService();
  const [factorID,setFactorID] = useState(0)
  const [showStorage,setShowStorage] = useState(false)
  const [storages,setStorages] = useState([]);


  useEffect(() => {

        Factor.show(factorId)
        .then((d) => {
                const factor = d.data.factor;
                
                setFactorID(factor.id)
                setTitle(factor.title);
                setCategoryId(factor.category_id);
                setPersonId(factor.person_id);
                setDate(factor.date);
                setDueDate(factor.due_date);
                setPaidPrice(factor.paid_price);
                setType(factor.type);
                setFactorProducts(factor.products)
                setFactorProducts(prev => prev.map((p,i) => ({...p,id : i+1,description : ''})))
        })
        .catch((e) => {
                if(e.response?.status === 401)
                handleLogout()
        });
    Factor.getStorages()
      .then((d) => {
        setStorages(d.data.storages);
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });
    Factor.getPersons()
      .then((d) => {
        setPersons(d.data.persons);
      })
      .catch((e) => {
        if(e.response?.status === 401)
          handleLogout()
      });

    Factor.getCategories()
      .then((d) => {
        setCategories(d.data.categories);
        setCategoryId(d.data.categories[0].id)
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
    
    setErrors(prev => ({...prev,title : Validate(title,["required","min:3"],'عنوان')}));
    setErrors(prev => ({...prev,date : Validate(date,["required"],'تاریخ')}));
    setErrors(prev => ({...prev,due_date : Validate(dueDate,["required"],'تاریخ سررسید')}));
    setErrors(prev => ({...prev,paid_price : Validate(paidPrice,["required",'integer'],'هزینه پرداخت شده')}));
    setErrors(prev => ({...prev,person_id : Validate(personId,["required"],'شخص')}));
    setErrors(prev => ({...prev,category_id : Validate(categoryId,["required"],'دسته بندی')}));
            
    if(errors.title == "" && errors.date == "" && errors.due_date == "" && errors.paid_price == "" && errors.person_id == "" && errors.category_id == ""){
      
      const productData = {
        title,
        date,
        type,
        due_date: dueDate,
        paid_price: paidPrice,
        person_id : personId,
        category_id : categoryId,
        products : factorProducts,
      };


      Factor.update(factorID,productData)
        .then((d) => {
          setAlert({
            type: "success",
            msg: d.data.msg,
          });

          navigate("/factors")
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
      }
  };

  const addProduct = () => {
    
    const newData = {
      id : factorProducts.length + 1,
      product_id : 0,
      name : '',
      description : '',
      unit : '',
      count : 0,
      unit_price : 0,
      tax : 0,
      discount : 0,
      total_price : 0,
    }

    setFactorProducts(prev => ([...prev,newData]))
  }

  const removeProduct = (pId) => {
    setFactorProducts(prev => prev.filter(fp => fp.id !== pId))
  }

  const findProduct = (q) => {
        Factor.findProduct(q)
        .then(d => {
          
          setProducts(d.data.products);
            
        }).catch()
  }

  const selectProduct = (pf,p) => {
    const newData = {
      product_id : pf.id,
      name : pf.name,
      unit : 'عدد',
      unit_price : type === 0 ? pf.sell_price : pf.buy_price
    }

    setFactorProducts(prev => prev.map(fp => fp.id === p.id ? {...fp,...newData} : fp))
  }

  const selectStorage = (s,p) => {
    const newData = {
        storage_id : s.id,
        storage_name : s.name
    }

    setFactorProducts(prev => prev.map(fp => fp.id === p.id ? {...fp,...newData} : fp))
  }

  const calculateTotalPrice = (pId) => {
    setFactorProducts(prev => prev.map(fp => {
      if(fp.id === pId){
        const total_price = (fp.unit_price * fp.count) - fp.discount + Number(fp.tax);
        
        return {...fp,total_price}
      }else
        return fp
  }))
  }

  const setValue = (value,fieldName,pId) => {
    setFactorProducts(prev => prev.map(fp => fp.id === pId ? {...fp,[fieldName] : value} : fp))
    calculateTotalPrice(pId)
  }

  return (
    <Authorize permission={"edit-factor"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">ویرایش فاکتور</div>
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
                  <span className=" text-sm text-slate-600 font-bold">دسته بندی ها</span>
                </div>
                <select
                  onChange={(e) => setCategoryId(e.target.value)}
                  type="text"
                  key={categories}
                  defaultValue={categoryId}
                  className={`${errors?.category_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key="">انتخاب دسته بندی</option>
                  {categories?.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.category_id}
                </div>
              </div>
              <div className="w-full">
                <div className="mb-1">
                  <span className=" text-sm text-slate-600 font-bold">شخص</span>
                </div>
                <select
                  onChange={(e) => setPersonId(e.target.value)}
                  type="text"
                  key={persons}
                  defaultValue={personId}
                  className={`${errors?.person_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key="">انتخاب شخص</option>
                  {persons?.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.id + " - " + c.first_name + " " + c.last_name}
                    </option>
                  ))}
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.person_id}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">تاریخ</div>
                <input
                  onChange={(e) => setDate(e.target.value)}
                  type="text"
                  defaultValue={formatDate(date)}
                  key={date}
                  className={`${errors?.date ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.date}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">تاریخ سررسید</div>
                <input
                  onChange={(e) => setDueDate(e.target.value)}
                  type="text"
                  defaultValue={formatDate(dueDate)}
                  key={dueDate}
                  className={`${errors?.due_date ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.due_date}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">هزینه پرداخت شده</div>
                <input
                  onChange={(e) => {
                    setPaidPrice(e.target.value.split(",").join(""))
                    e.target.value = Number(e.target.value.split(",").join("")).toLocaleString()
                  }}
                  type="text"
                  defaultValue={Number(paidPrice).toLocaleString()}
                  key={factorProducts}
                  className={`${errors?.paid_price ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.paid_price}
                </div>
              </div>
              <div className="w-full">
                <div className="mb-1">
                  <span className=" text-sm text-slate-600 font-bold">نوع فاکتور</span>
                </div>
                <select
                  onChange={(e) => setType(e.target.value)}
                  type="text"
                  defaultValue={type}
                  className={`${errors?.person_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key="">فروش</option>
                  <option value="1" key="">خرید</option>
                  <option value="2" key="">برگشت از فروش</option>
                  <option value="3" key="">برگشت از خرید</option>
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors?.person_id}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white w-full min-h-56 rounded shadow border">
                   <div className="flex border-b border-b-gray-400 text-sm font-bold text-slate-600">
                                  <div className="w-10 h-10 border-l flex justify-center items-center">#</div>
                                  <div className="w-32 h-10 border-l flex justify-center items-center">کد کالا</div>
                                  <div className="w-72 h-10 border-l flex justify-center items-center">نام کالا</div>
                                  <div className="w-72 h-10 border-l flex justify-center items-center">انبار</div>
                                  <div className="w-20 h-10 border-l flex justify-center items-center">واحد</div>
                                  <div className="w-20 h-10 border-l flex justify-center items-center">تعداد</div>
                                  <div className="w-36 h-10 border-l flex justify-center items-center">قیمت پایه</div>
                                  <div className="w-36 h-10 border-l flex justify-center items-center">مالیات</div>
                                  <div className="w-36 h-10 border-l flex justify-center items-center">تخفیف</div>
                                  <div className="w-36 h-10 border-l flex justify-center items-center">قیمت کل</div>
                                  <div className="w-36 h-10 flex justify-center items-center">عملیات</div>
                  </div>
                  {factorProducts?.map((p,i) => (
                      <div key={p.id} className="flex border-b border-b-gray-200 text-sm text-slate-800">
                                    <div className="w-10 h-10 border-l flex justify-center items-center">{p.id}</div>
                                    <div className="w-32 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => setValue(e.target.value,'product_code',p.id)} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-72 h-10 border-l flex justify-center items-center relative">
                                      <input type="text" key={p.name} defaultValue={p.name} onClick={() => setShowProducts(true)} onChange={(e) => findProduct(e.target.value)} className="w-full h-full px-4 outline-none" />
                                      {showProducts && <div className="absolute w-72 top-10 right-0 h-56 shadow-lg border bg-white rounded-md">
                                        {products?.map(pf => (
                                          <button key={pf.id} onClick={() => {
                                            setShowProducts(false)
                                            selectProduct(pf,p)
                                          }} title={pf.name} className="w-full h-10 truncate font-bold flex justify-start items-center p-4 border-b last:border-b-0 hover:bg-gray-100 transition-all duration-500">
                                            {pf.name}
                                          </button>
                                        ))}
                                      </div>}
                                    </div>
                                    <div className="w-72 h-10 border-l flex justify-center items-center relative">
                                      <input type="text" key={p.name} defaultValue={p.storage_name} onClick={() => setShowStorage(true)} className="w-full h-full px-4 outline-none" />
                                      {showStorage && <div className="absolute w-72 top-10 right-0 h-56 shadow-lg border bg-white rounded-md">
                                        {storages?.map(s => (
                                          <button key={s.id} onClick={() => {
                                            setShowStorage(false)
                                            selectStorage(s,p)
                                            
                                          }} title={s.name} className="w-full h-10 truncate font-bold flex justify-start items-center p-4 border-b last:border-b-0 hover:bg-gray-100 transition-all duration-500">
                                            {s.name}
                                          </button>
                                        ))}
                                      </div>}
                                    </div>
                                    <div className="w-20 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => setValue(e.target.value,'unit',p.id)} defaultValue={p.unit} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-20 h-10 border-l flex justify-center items-center"><input type="text" defaultValue={p.count} onChange={(e) => setValue(e.target.value,'count',p.id)} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => {
                                      setValue(e.target.value.split(',').join(''),'unit_price',p.id)
                                      e.target.value = Number(e.target.value.split(',').join(''))?.toLocaleString()
                                      }} key={p.name} defaultValue={Number(p.unit_price)?.toLocaleString()} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => {
                                      setValue(e.target.value.split(',').join(''),'tax',p.id)
                                      e.target.value = Number(e.target.value.split(',').join(''))?.toLocaleString()
                                      }} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center"><input type="text" onChange={(e) => {
                                      setValue(e.target.value.split(',').join(''),'discount',p.id)
                                      e.target.value = Number(e.target.value.split(',').join(''))?.toLocaleString()
                                      }} className="w-full h-full text-center outline-none" /></div>
                                    <div className="w-36 h-10 border-l flex justify-center items-center">{Number(p.total_price)?.toLocaleString()}</div>
                                    <div className="w-36 h-10 flex justify-center items-center">
                                      <button onClick={() => setDeleteModal({
                                              show : true,
                                              data : p.id,
                                              func : removeProduct
                                      })} className=" bg-red-400 hover:bg-red-500 hover:text-white rounded-full h-8 w-8 flex justify-center items-center">
                                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-4 text-inherit" fill="currentColor"><path d="M177.1 48l93.7 0c2.7 0 5.2 1.3 6.7 3.6l19 28.4-145 0 19-28.4c1.5-2.2 4-3.6 6.7-3.6zM354.2 80L317.5 24.9C307.1 9.4 289.6 0 270.9 0L177.1 0c-18.7 0-36.2 9.4-46.6 24.9L93.8 80 80.1 80 32 80l-8 0C10.7 80 0 90.7 0 104s10.7 24 24 24l11.6 0L59.6 452.7c2.5 33.4 30.3 59.3 63.8 59.3l201.1 0c33.5 0 61.3-25.9 63.8-59.3L412.4 128l11.6 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0-48.1 0-13.7 0zm10.1 48L340.5 449.2c-.6 8.4-7.6 14.8-16 14.8l-201.1 0c-8.4 0-15.3-6.5-16-14.8L83.7 128l280.6 0z"/></svg>                                                        
                                      </button>
                                    </div>
                    </div>
                  ))}
                  <button onClick={() => addProduct()} className="bg-white shadow border text-sm w-full h-10">
                      افزودن کالا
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

export default EditFactor;

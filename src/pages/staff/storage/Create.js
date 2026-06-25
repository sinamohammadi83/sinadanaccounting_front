import { useContext, useEffect, useState } from "react";
import PersonService from "../../../services/Person";
import Autentication from "../../../services/Autentication";
import { useNavigate } from "react-router-dom";
import { PublicContext } from "../../../components/provider/staff/PublicProvider";
import StaffLayout from "../Layout";
import ProductService from "../../../services/Product";
import Validate, { hasError } from "../../../components/Validate";
import Authorize from "../../../components/Authorize";

const CreateProduct = () => {
  const { setAlert, setIsLogin, handleLogout } = useContext(PublicContext);

  const [name, setName] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [count, setCount] = useState(1);
  const [categoryId, setCategoryId] = useState("");
  const [categories,setCategories] = useState([]);
  const [productCode,setProductCode] = useState('')
  const [errors,setErrors] = useState({})
  
  const navigate = useNavigate()

  useEffect(() => {
    const Product = new ProductService();


    Product.getCategories()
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
    setErrors({});
    
    setErrors(prev => ({...prev,name : Validate(name,["required","min:3"],'نام')}));
    setErrors(prev => ({...prev,buy_price : Validate(buyPrice,["required","integer","min:1000"],'قیمت خرید')}));
    setErrors(prev => ({...prev,sell_price : Validate(sellPrice,["required","integer","min:1000"],'قیمت فروش')}));
    setErrors(prev => ({...prev,count : Validate(count,["required","integer","min:1"],'تعداد')}));
    setErrors(prev => ({...prev,category_id : Validate(categoryId,["required"],'دسته بندی')}));
      
    
    if(errors.name == "" && errors.buy_price == "" && errors.sell_price == "" && errors.count == "" && errors.category_id == ""){
      const productData = {
        name,
        buy_price: buyPrice,
        sell_price: sellPrice,
        count,
        category_id : categoryId,
        product_code:productCode
      };

      const Product = new ProductService();

      Product.create(productData)
        .then((d) => {
          setAlert({
            type: "success",
            msg: d.data.msg,
          });

          navigate("/products")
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


  return (
    <Authorize permission={"create-product"}>
      <StaffLayout>
        <div className=" p-10">
          <div className="text-lg border-b pb-5 mb-10 font-bold border-b-gray-500">افزودن کالا</div>
          <div className="min-h-[26rem]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 w-full mb-10">
              <div>
                <div className="mb-2 text-sm text-slate-600 font-bold">نام</div>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  className={`${errors.first_name ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.name}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">کد کالا</div>
                <input
                  onChange={(e) => setProductCode(e.target.value)}
                  type="text"
                  defaultValue={''}
                  className={`${errors.product_code ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.product_code}
                </div>
              </div>
              
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">قیمت خرید</div>
                <input
                  onChange={(e) => {
                    setBuyPrice(e.target.value.split(",").join(""))
                    e.target.value = Number(e.target.value.split(",").join("")).toLocaleString()
                  }}
                  type="text"
                  className={`${errors.community ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.buy_price}
                </div>
              </div>
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">قیمت فروش</div>
                <input
                  onChange={(e) => {
                    setSellPrice(e.target.value.split(",").join(""))
                    e.target.value = Number(e.target.value.split(",").join("")).toLocaleString()
                  }}
                  type="text"
                  className={`${errors.community ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.sell_price}
                </div>
              </div>
              
              <div className="">
                <div className="mb-2 text-sm text-slate-600 font-bold">تعداد</div>
                <input
                  onChange={(e) => setCount(e.target.value)}
                  type="text"
                  defaultValue={1}
                  className={`${errors.community ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                />
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.count}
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
                  defaultValue={categories[0]?.id}
                  className={`${errors.province_id ? "border-2 border-red-500" : "border-gray-300 border"} text-sm rounded-lg w-full h-10 bg-white  focus:border-gray-600 outline-none px-4`}
                >
                  <option value="0" key="">انتخاب دسته بندی</option>
                  {categories?.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <div className="text-red-500 font-bold mt-2 text-sm">
                  {errors.storage_id}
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

export default CreateProduct;

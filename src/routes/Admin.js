import { useContext, useEffect, useState } from "react"
import { Route, Routes, useNavigate } from "react-router-dom"
import Home from "../pages/Home"
import IndexProduct from "../pages/product/Index"
import ShowProduct from "../pages/product/Show"
import EditProduct from "../pages/product/Edit"
import CreateProduct from "../pages/product/Create"
import CreateUser from "../pages/user/Create"
import IndexDocument from "../pages/document/Index"
import CreateDocument from "../pages/document/Create"
import EditDocument from "../pages/document/Edit"
import IndexUser from "../pages/user/Index"
import IndexFactorBuy from "../pages/factor/buy/Index"
import CreateFactorBuy from "../pages/factor/buy/Create"
import CreateFactorSell from "../pages/factor/sell/Create"
import IndexFactorSell from "../pages/factor/sell/Index"
import EditFactorBuy from "../pages/factor/buy/Edit"
import EditUser from "../pages/user/Edit"
import EditFactorSell from "../pages/factor/sell/Edit"
import ReportProduct from "../pages/report/product"
import IndexReport from "../pages/report/Index"
import FactorReport from "../pages/report/Factor"
import { LoginContext } from "../components/context/LoginContext"
import Pdf from "../pages/factor/Pdf"
import CreatePdf from "../pages/factor/CreatePdf"
import CreateRecevie from "../pages/user/recevie/Create"
import IndexRecevie from "../pages/user/recevie/Index"
import CreatePay from "../pages/user/pay/Create"
import IndexPay from "../pages/user/pay/Index"
import IndexShareholders from "../pages/user/IndexShareholders"
import CreateService from "../pages/product/service/Create"
import ProductsBarcode from "../pages/product/Barcode"
import IndexAdmin from "../pages/admin/Index"
import CreateAdmin from "../pages/admin/Create"
import EditAdmin from "../pages/admin/Edit"
import ShowFactorBuy from "../pages/factor/buy/Show"
import ShowFactorSell from "../pages/factor/sell/Show"

const Admin = ({isLogin}) => {

    

    return (
        <Routes>
            <Route path={"/"} />
        </Routes>
    )
}

export default Admin
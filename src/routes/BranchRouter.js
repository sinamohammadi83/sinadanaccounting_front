import { Route, Routes } from "react-router-dom";
import PublicProvider from "../components/provider/staff/PublicProvider";
import Home from "../pages/staff/Home";
import CreatePerson from "../pages/staff/person/Create";
import IndexPerson from "../pages/staff/person/Index";
import EditPerson from "../pages/staff/person/Edit";
import IndexProduct from "../pages/staff/storage/Index";
import CreateProduct from "../pages/staff/storage/Create";
import EditProduct from "../pages/staff/storage/Edit";
import CreateFactor from "../pages/staff/factor/Create";
import IndexFactor from "../pages/staff/factor/Index";
import EditFactor from "../pages/staff/factor/Edit";
import CreateRole from "../pages/staff/role/Create";
import IndexRole from "../pages/staff/role/Index";
import EditRole from "../pages/staff/role/Edit";
import IndexReport from "../pages/staff/report/Index";

const StaffRouter = ({ setIsLogin }) => {
  return (
    <PublicProvider setIsLogin={setIsLogin}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/persons/create" element={<CreatePerson />} />
        <Route path="/persons" element={<IndexPerson />} />
        <Route path="/persons/:personId" element={<EditPerson />} />
        <Route path="/products" element={<IndexProduct />} />
        <Route path="/product/create" element={<CreateProduct />} />
        <Route path="/product/:productId" element={<EditProduct />} />
        <Route path="/factor/create" element={<CreateFactor />} />
        <Route path="/factors" element={<IndexFactor />} />
        <Route path="/factor/:factorId" element={<EditFactor />} />
        <Route path="/role/create" element={<CreateRole />} />
        <Route path="/roles" element={<IndexRole />} />
        <Route path="/role/:roleId" element={<EditRole />} />
        <Route path="/reports" element={<IndexReport />} />

      </Routes>
    </PublicProvider>
  );
};

export default StaffRouter;

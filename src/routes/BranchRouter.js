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
import IndexLedger from "../pages/staff/ledger/Index";
import CreateStaff from "../pages/staff/staff/Create";
import IndexStaff from "../pages/staff/staff/Index";
import EditStaff from "../pages/staff/staff/Edit";
import CreateAccount from "../pages/staff/account/Create";
import IndexAccount from "../pages/staff/account/Index";
import EditAccount from "../pages/staff/account/Edit";
import CreateDocument from "../pages/staff/document/Create";
import IndexDocument from "../pages/staff/document/Index";
import EditDocument from "../pages/staff/document/Edit";
import Restore from "../pages/staff/Restore";
import Backup from "../pages/staff/Backup";
import IndexPartyTransaction from "../pages/staff/partyTransaction/Index";
import ShowPartyTransaction from "../pages/staff/partyTransaction/Show";
import CreateLedger from "../pages/staff/ledger/Create";

const BranchRouter = ({ setIsLogin }) => {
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
        <Route path="/ledgers" element={<IndexLedger />} />
        <Route path="/ledger/create" element={<CreateLedger />} />
        <Route path="/staff/create" element={<CreateStaff />} />
        <Route path="/staffs" element={<IndexStaff />} />
        <Route path="/staff/:staffId" element={<EditStaff />} />
        <Route path="/account/create" element={<CreateAccount />} />
        <Route path="/accounts" element={<IndexAccount />} />
        <Route path="/account/:accountId" element={<EditAccount />} />
        <Route path="/document/create" element={<CreateDocument />} />
        <Route path="/documents" element={<IndexDocument />} />
        <Route path="/document/:documentId" element={<EditDocument />} />
        <Route path="/restore" element={<Restore/>} />
        <Route path="/backup" element={<Backup/>} />
        <Route path="/party-transactions" element={<IndexPartyTransaction/>} />
        <Route path="/party-transactions/:personId" element={<ShowPartyTransaction/>} />


      </Routes>
    </PublicProvider>
  );
};

export default BranchRouter;

import { Route, Routes } from "react-router-dom";
import PublicProvider from "../components/provider/staff/PublicProvider";
import Home from "../pages/staff/Home";
import CreatePerson from "../pages/staff/person/Create";
import IndexPerson from "../pages/staff/person/Index";
import EditPerson from "../pages/staff/person/Edit";
import IndexStorage from "../pages/staff/storage/Index";

const StaffRouter = ({ setIsLogin }) => {
  return (
    <PublicProvider setIsLogin={setIsLogin}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/persons/create" element={<CreatePerson />} />
        <Route path="/persons" element={<IndexPerson />} />
        <Route path="/persons/:personId" element={<EditPerson />} />
        <Route path="/storages" element={<IndexStorage />} />

      </Routes>
    </PublicProvider>
  );
};

export default StaffRouter;

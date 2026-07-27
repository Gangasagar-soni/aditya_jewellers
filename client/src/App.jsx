import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
const Home = lazy(() => import("./pages/Home")),
  Catalogue = lazy(() => import("./pages/Catalogue")),
  Detail = lazy(() => import("./pages/Detail")),
  Contact = lazy(() => import("./pages/Contact")),
  Location = lazy(() => import("./pages/Location")),
  Login = lazy(() => import("./features/admin/Login")),
  Dashboard = lazy(() => import("./features/admin/Dashboard")),
  Categories = lazy(() => import("./features/admin/Categories")),
  Jewellery = lazy(() => import("./features/admin/Jewellery"));
const Load = () => <div className="page-skeleton" aria-label="Loading" />;
const Guard = ({ children }) =>
  localStorage.getItem("aj_token") ? (
    children
  ) : (
    <Navigate to="/admin/login" replace />
  );
export default function App() {
  return (
    <Suspense fallback={<Load />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="catalogue" element={<Catalogue />} />
          <Route path="jewellery/:slug" element={<Detail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="location" element={<Location />} />
        </Route>
        <Route path="admin/login" element={<Login />} />
        <Route
          path="admin"
          element={
            <Guard>
              <AdminLayout />
            </Guard>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="jewellery" element={<Jewellery />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
}

import { Routes,Route } from "react-router-dom";
import Signup from "../pages/signup.tsx";
import Layout from "../components/layout.tsx";
import MainLayout from "../layout/mainLayout.tsx";
import AuthLayout from "../layout/authLayout.tsx";

function AppRoutes() {
    return(
        <Routes>
            <Route  element={<MainLayout />}>
            <Route path="/" element={<Layout />} />
            </Route>

            <Route element={<AuthLayout />}>
                <Route path="/signup" element={<Signup />} />
            </Route>
        </Routes>
    )
}

export default AppRoutes;
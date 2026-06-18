import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Orders from "./pages/Orders";
import Kanban from "./pages/Kanban";
import Login from "./pages/Login";

function App() {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>

                    <Route path="/" element={<Dashboard />} />
                    <Route path="/clients" element={<Clients />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/kanban" element={<Kanban />} />
                    <Route path="/login" element={<Login />} />

                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

export default App;
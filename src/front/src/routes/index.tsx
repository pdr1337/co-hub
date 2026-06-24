import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/login";
import Register from "../pages/register";
import Profile from "../pages/profile";
import EditProfile from "../pages/edit-profile";
import DeleteProfile from "../pages/delete-profile";
import Resources from "../pages/resources";
import EditRoom from "../pages/edit-room";
import CreateRoom from "../features/gerenciamentoRecursos/components/create-room";
import Room from "../pages/room";
import SelectRoom from "../pages/select-room";
import EndStay from "../pages/end-stay";
import Checkout from "../pages/checkout";
import PayCard from "../pages/pay-card";
import PayPix from "../pages/pay-pix";
import RegisterPending from "../pages/register-pending";
import CupomFiscal from "../pages/cupom-fiscal";
import Home from "../pages/home";
import MyReservations from "../pages/my-reservations";
import ServicosPrestados from "../pages/servicos-prestados";
import Gestao from "../pages/gestao";
import { OwnerRoute, ProtectedRoute, PublicRoute } from "./guards";
import AppShell from "../components/AppShell";

export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PublicRoute />}>
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route element={<AppShell />}>
                        <Route path="/home" element={<Home />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/profile/edit" element={<EditProfile />} />
                        <Route path="/profile/delete" element={<DeleteProfile />} />
                        <Route path="/resources" element={<Resources />} />
                        <Route path="/select-room" element={<SelectRoom />} />
                        <Route path="/room/:id" element={<Room />} />
                        <Route path="/minhas-reservas" element={<MyReservations />} />
                        <Route path="/end-stay" element={<EndStay />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/checkout/card" element={<PayCard />} />
                        <Route path="/checkout/pix" element={<PayPix />} />
                        <Route path="/register-pending" element={<RegisterPending />} />
                        <Route path="/cupom-fiscal" element={<CupomFiscal />} />
                    </Route>
                </Route>

                <Route element={<OwnerRoute />}>
                    <Route element={<AppShell />}>
                        <Route path="/resources/edit/:id" element={<EditRoom />} />
                        <Route path="/create-room" element={<CreateRoom />} />
                        <Route path="/servicos-prestados" element={<ServicosPrestados />} />
                        <Route path="/gestao" element={<Gestao />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

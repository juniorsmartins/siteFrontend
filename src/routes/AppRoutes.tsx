import { Routes, Route } from "react-router";
import { Home } from "../pages/Home";
import { Sobre } from "../pages/Sobre";
import { Contato } from "../pages/Contato";
import { NotFound } from "../pages/NotFound";
import { Layout } from "../components/Layout";

export function AppRoutes() {

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/" index element={<Home />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/contato" element={<Contato />} />

                <Route path="*" element={<NotFound />} />
            </Route>

        </Routes>
    )
}
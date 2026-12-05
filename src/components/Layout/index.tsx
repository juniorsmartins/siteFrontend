import { Header } from "../Header";
import { Footer } from "../Footer";
import { Outlet } from "react-router";
import styles from "./styles.module.css";

export function Layout() {

    return (
        <main className={styles.main}>
            <Header />
            <Outlet />
            <Footer />
        </main>
    )
}
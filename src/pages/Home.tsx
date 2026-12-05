import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Capa } from "../components/Capa";
import "../global.css";
import styles from "./home.module.css";

export function Home() {
    return (
        <main className={styles.main}>
            <Header />
            <Capa />
            <Footer />
        </main>
    )
}
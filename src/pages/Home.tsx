import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Capa } from "../components/Capa";
import "../global.css";
import styles from "./home.module.css";

export function Home() {
    return (
        <div className={styles.container}>
            <h1>Home</h1>
            <Header />
            <Capa />
            <Footer />
        </div>
    )
}
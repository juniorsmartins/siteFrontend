import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import "../global.css";
import styles from "./notfound.module.css"

export function NotFound() {
    return (
        <main className={styles.main}>
            <Header />
            <div className={styles.container}>
                <h1>404</h1>
                <p>Página não encontrada</p>
            </div>
            <Footer />
        </main>
    )
}
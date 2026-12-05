import "../global.css";
import styles from "./notfound.module.css"

export function NotFound() {
    return (
        <main className={styles.main}>
            <h1>404</h1>
            <p>Página não encontrada</p>
        </main>
    )
}
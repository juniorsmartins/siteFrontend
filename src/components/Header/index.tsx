import styles from "./styles.module.css"

export function Header() {

    return (
        <header className={styles.header}>
            <div className={styles.headerTopo}>
                <p>DATA</p>
                <p>HORA</p>
                <p>LOCALIZAÇÃO</p>
                <p>CLIMA</p>
            </div>
            <div>
                <h1>Kortex News</h1>
                <p>Jornalismo Tecnológico e Independente</p>
            </div>
            <nav className={styles.nav}>
                <ul>
                    <li> <a href="/">Home</a> </li>
                    <li> <a href="/sobre">Sobre</a> </li>
                    <li> <a href="/contato">Contato</a> </li>
                </ul>
            </nav>
        </header>
    )
}
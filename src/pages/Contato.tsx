import "../global.css";
import styles from './contato.module.css';

export function Contato() {
    return (
        <main className={styles.main} >

            <div className={styles.containerHat}>
                <h1 className={styles.title}>Fale Conosco</h1>
                <h2 className={styles.subtitle}>Suas opiniões, sugestões de pauta e dúvidas são fundamentais para nosso trabalho.</h2>
            </div>

            <div className={styles.containerGrid}>
                <aside className={styles.asideCard}>
                    <h3>Informações da Redação</h3>
                    <p>Entre em contato diretamente pelos nossos canais oficiais ou utilize o formulário ao lado.</p>

                    <div className={styles.asideItem}>
                        <div className={styles.asideIcon}><i className="bi bi-envelope-fill"></i></div>
                        <div>
                            <strong>E-mail</strong>
                            <p>Teste</p>
                        </div>
                    </div>

                    <div className={styles.asideItem}>
                        <div className={styles.asideIcon}><i className="bi bi-geo-alt-fill"></i></div>
                        <div>
                            <strong>Localização</strong>
                            <p>Teste</p>
                        </div>
                    </div>

                    <div className={styles.asideItem}>
                        <div className={styles.asideIcon}><i className="bi bi-clock-fill"></i></div>
                        <div>
                            <strong>Atendimento</strong>
                            <p>Teste</p>
                        </div>
                    </div>
                </aside>

                <section className={styles.sectionCard}>
                    <h3>Bloco formulário</h3>
                    <form>

                    </form>
                </section>
            </div>

        </main>
    )
}
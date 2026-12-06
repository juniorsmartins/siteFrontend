import "../global.css";
import styles from './contato.module.css';
import { Button } from "../components/Button";

export function Contato() {
    return (
        <main className={styles.main} >

            <div className={styles.containerHat}>
                <h1 className={styles.hatTitle}>Fale Conosco</h1>
                <h2 className={styles.hatSubtitle}>Suas opiniões, sugestões de pauta e dúvidas são fundamentais para nosso trabalho.</h2>
            </div>

            <div className={styles.containerGrid}>
                <aside className={styles.asideCard}>

                    <h3>Informações da Redação</h3>
                    <p>Entre em contato pelos nossos canais oficiais ou utilize o formulário ao lado.</p>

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
                    <form id="form-contato">
                        <div>
                            <div>
                                <label>Nome</label>
                                <input type="text" placeholder="Digite seu nome completo" required></input>
                            </div>
                            <div>
                                <label>E-mail</label>
                                <input type="email" placeholder="Digite seu e-mail" required></input>
                            </div>
                        </div>
                        <div>
                            <label>Motivo do contato</label>
                            <select></select>
                        </div>
                        <div>
                            <label>Sua mensagem</label>
                            <textarea placeholder="Digite sua mensagem" required></textarea>
                        </div>
                        <Button text="Enviar" />
                    </form>
                </section>
            </div>

        </main>
    )
}
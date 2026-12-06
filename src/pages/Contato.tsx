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
                        <div className={styles.formRow}>
                            <div className={styles.formColumn}>
                                <label className="formLabel">Nome</label>
                                <input id="formName" type="text" placeholder="Digite seu nome completo" required></input>
                            </div>
                            <div className={styles.formColumn}>
                                <label className="formLabel">E-mail</label>
                                <input id="formEmail" type="email" placeholder="Digite seu e-mail" required></input>
                            </div>
                        </div>
                        <div className={styles.formColumn}>
                            <label className="formLabel">Motivo do contato</label>
                            <select id="formReason" required>
                                <option value="" disabled selected>Selecione uma opção</option>
                                <option value="suggestion">Sugestão de Pauta / Denúncia</option>
                                <option value="correction">Correção de Conteúdo</option>
                                <option value="advertising">Publicidade / Comercial</option>
                                <option value="questions">Dúvidas Gerais</option>
                                <option value="others">Outro Assunto</option>
                            </select>
                        </div>
                        <div className={styles.formColumn}>
                            <label className="formLabel">Mensagem</label>
                            <textarea id="formMessage" placeholder="Digite sua mensagem" required></textarea>
                        </div>
                        <Button text="Enviar" />
                    </form>
                </section>
            </div>

        </main>
    )
}
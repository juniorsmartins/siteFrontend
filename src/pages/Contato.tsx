import "../global.css";
import styles from './contato.module.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "../components/Button";
import { sendMessage } from "../services/api"

const schema = z.object({
    name: z.string()
        .min(1, "Campo obrigatório")
        .min(3, "Digite pelo menos 3 caracteres.")
        .max(50, "Digite no máximo 50 caracteres."),

    email: z.email("E-mail inválido"),

    reason: z.string()
        .min(1, "Campo obrigatório"),

    message: z.string()
        .min(1, "Campo obrigatório")
        .min(10, "Digite pelo menos dez caracteres.")
        .max(200, "Digite no máximo 200 caracteres."),
});

type Schema = z.infer<typeof schema>

export function Contato() {

    const { register, handleSubmit, formState: { errors } } = useForm<Schema>({
        defaultValues: {
            name: "",
            email: "",
            reason: "",
            message: ""
        },
        resolver: zodResolver(schema)
    });

    async function onSubmit(data: Schema) {
        console.log(data);
        await sendMessage(data);
        console.log("Formulário enviado com sucesso.");
    }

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

                    <form id="form-contato" onSubmit={handleSubmit(onSubmit)} >

                        <div className={styles.formRow}>
                            <div className={styles.formColumn}>
                                <label className="formLabel">Nome</label>
                                <input type="text"
                                    {...register("name")}
                                    placeholder="Digite seu nome completo" ></input>
                                <p>{errors.name?.message}</p>
                            </div>
                            <div className={styles.formColumn}>
                                <label className="formLabel">E-mail</label>
                                <input type="email"
                                    {...register("email")}
                                    placeholder="Digite seu e-mail" ></input>
                                <p>{errors.email?.message}</p>
                            </div>
                        </div>

                        <div className={styles.formColumn}>
                            <label className="formLabel">Motivo do contato</label>
                            <select id="formReason" {...register("reason")} >
                                <option value="" disabled >Selecione uma opção</option>
                                <option value="suggestion">Sugestão de Pauta / Denúncia</option>
                                <option value="correction">Correção de Conteúdo</option>
                                <option value="advertising">Publicidade / Comercial</option>
                                <option value="questions">Dúvidas Gerais</option>
                                <option value="others">Outro Assunto</option>
                            </select>
                            <p>{errors.reason?.message}</p>
                        </div>

                        <div className={styles.formColumn}>
                            <label className="formLabel">Mensagem</label>
                            <textarea id="formMessage" {...register("message")} rows={5} placeholder="Digite sua mensagem" ></textarea>
                            <p>{errors.message?.message}</p>
                        </div>

                        <Button type="submit" text="Enviar" />

                    </form>

                </section>
            </div>

        </main>
    )
}
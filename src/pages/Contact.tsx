import "../global.css";
import styles from './contato.module.css';
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "../components/Button";
import { sendMessage } from "../services/api"

// 1. Schema de validação com Zod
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

// Tipo TypeScript inferido automaticamente a partir do schema Zod
type Schema = z.infer<typeof schema>

export function Contato() {

    // 2. Estado local que controla se o card deve exibir o formulário ou a confirmação
    const [isSent, setIsSent] = useState(false);

    // 3. Configuração do React Hook Form
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting, isSubmitSuccessful }
    } = useForm<Schema>({
        defaultValues: {
            name: "",
            email: "",
            reason: "",
            message: ""
        },
        resolver: zodResolver(schema)
    });

    // 4. Função executada somente quando todos os campos passam pelo Zod
    async function onSubmit(data: Schema) {
        try {

            // Aguarda a resposta do backend/banco de dados
            await sendMessage(data);

            // Só chega aqui se a requisição NÃO lançar erro (status 2xx)
            setIsSent(true); // Alterna para o card de confirmação.

        } catch (error) {
            // Registra erro global no formulário e garante isSubmitSuccessful = false
            setError("root.serverError", {
                type: "server",
                message: "Não foi possível enviar sua mensagem. Tente novamente em instantes.",
            });
        }
    }

    // 5. Limpeza oficial do formulário após envio bem-sucedido
    useEffect(() => {
        if (isSubmitSuccessful) {
            reset();
        }
    }, [isSubmitSuccessful, reset]);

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

                    {/* 6. Renderização condicional: card de sucesso OU formulário */}
                    {isSent ? (
                        <div className={styles.successBox} role="status">
                            <div className={styles.successIcon}>
                                <i className="bi bi-check-circle-fill"></i>
                            </div>
                            <h3>Mensagem enviada com sucesso!</h3>
                            <p>
                                Obrigado por entrar em contato com a nossa redação. Sua mensagem foi
                                registrada e responderemos o mais breve possível.
                            </p>
                            <Button
                                type="button"
                                text="Enviar outra mensagem"
                                onClick={() => setIsSent(false)}
                            />
                        </div>
                    ) : (
                        <form id="form-contato" onSubmit={handleSubmit(onSubmit)} noValidate>
                            <div className={styles.formRow}>
                                <div className={styles.formColumn}>
                                    <label htmlFor="formName" className="formLabel">Nome</label>
                                    <input
                                        id="formName"
                                        type="text"
                                        aria-invalid={errors.name ? "true" : "false"}
                                        {...register("name")}
                                        placeholder="Digite seu nome completo"
                                    />
                                    {errors.name && <p role="alert">{errors.name.message}</p>}
                                </div>

                                <div className={styles.formColumn}>
                                    <label htmlFor="formEmail" className="formLabel">E-mail</label>
                                    <input
                                        id="formEmail"
                                        type="email"
                                        aria-invalid={errors.email ? "true" : "false"}
                                        {...register("email")}
                                        placeholder="Digite seu e-mail"
                                    />
                                    {errors.email && <p role="alert">{errors.email.message}</p>}
                                </div>
                            </div>

                            <div className={styles.formColumn}>
                                <label htmlFor="formReason" className="formLabel">Motivo do contato</label>
                                <select
                                    id="formReason"
                                    aria-invalid={errors.reason ? "true" : "false"}
                                    {...register("reason")}
                                >
                                    <option value="" disabled>Selecione uma opção</option>
                                    <option value="suggestion">Sugestão de Pauta / Denúncia</option>
                                    <option value="correction">Correção de Conteúdo</option>
                                    <option value="advertising">Publicidade / Comercial</option>
                                    <option value="questions">Dúvidas Gerais</option>
                                    <option value="others">Outro Assunto</option>
                                </select>
                                {errors.reason && <p role="alert">{errors.reason.message}</p>}
                            </div>

                            <div className={styles.formColumn}>
                                <label htmlFor="formMessage" className="formLabel">Mensagem</label>
                                <textarea
                                    id="formMessage"
                                    rows={5}
                                    aria-invalid={errors.message ? "true" : "false"}
                                    {...register("message")}
                                    placeholder="Digite sua mensagem"
                                />
                                {errors.message && <p role="alert">{errors.message.message}</p>}
                            </div>

                            {/* 7. Erro geral vindo do backend (ex.: servidor offline ou erro 500) */}
                            {errors.root?.serverError && (
                                <p className={styles.serverError} role="alert">
                                    {errors.root.serverError.message}
                                </p>
                            )}

                            {/* 8. Botão desabilitado enquanto a Promise do onSubmit não termina */}
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                text={isSubmitting ? "Enviando..." : "Enviar"}
                            />
                        </form>
                    )}

                </section>
            </div>

        </main>
    )
}
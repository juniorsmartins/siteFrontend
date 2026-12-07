# Formulário de Contato — Confirmação de Envio e Limpeza (Opção 2)

Este documento explica passo a passo como implementar na página [Contact.tsx](file:///home/junior-martins/Projetos/siteFrontend/src/pages/Contact.tsx) o fluxo completo de:

1. **Envio assíncrono** para o backend via `sendMessage` ([api.ts](file:///home/junior-martins/Projetos/siteFrontend/src/services/api.ts)).
2. **Tratamento de erro de servidor** com `try/catch` e `setError("root.serverError", ...)`.
3. **Bloqueio contra duplo clique** durante o envio usando `isSubmitting`.
4. **Limpeza automática do formulário** seguindo a recomendação oficial do React Hook Form (`useEffect` + `isSubmitSuccessful` + `reset()`).
5. **Tela/Card de confirmação** (Opção 2) substituindo o formulário após o envio bem-sucedido, com opção de enviar uma nova mensagem.

---

## Visão geral do fluxo

```text
Usuário clica em "Enviar"
   │
   ▼
Zod valida os campos (name, email, reason, message)
   ├── Inválido → exibe erros nos campos; onSubmit NÃO roda.
   └── Válido   → handleSubmit chama onSubmit(data)
                     │
                     ├── isSubmitting = true (botão desabilitado: "Enviando...")
                     │
                     ├── await sendMessage(data) → Sucesso!
                     │      ├── setIsSent(true) → exibe card de confirmação
                     │      └── handleSubmit marca isSubmitSuccessful = true
                     │             └── useEffect detecta e chama reset()
                     │                 (campos voltam para defaultValues)
                     │
                     └── await sendMessage(data) → Erro (API offline / 4xx / 5xx)
                            ├── catch captura a exceção
                            ├── setError("root.serverError", ...) exibe erro geral
                            └── isSubmitSuccessful = false (campos NÃO são limpos)
```

---

## Código completo comentado — `src/pages/Contact.tsx`

Abaixo está o código completo de como fica o arquivo [Contact.tsx](file:///home/junior-martins/Projetos/siteFrontend/src/pages/Contact.tsx) com a **Opção 2** aplicada e comentada:

```tsx
import { useEffect, useState } from "react";
import "../global.css";
import styles from './contato.module.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../components/Button";
import { sendMessage } from "../services/api";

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
type Schema = z.infer<typeof schema>;

export function Contato() {
    // 2. Estado local que controla se o card deve exibir o formulário ou a confirmação
    const [isSent, setIsSent] = useState(false);

    // 3. Configuração do React Hook Form
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<Schema>({
        defaultValues: {
            name: "",
            email: "",
            reason: "",
            message: "",
        },
        resolver: zodResolver(schema),
    });

    // 4. Função executada somente quando todos os campos passam pelo Zod
    async function onSubmit(data: Schema) {
        try {
            // Aguarda a resposta do backend/banco de dados
            await sendMessage(data);

            // Só chega aqui se a requisição NÃO lançar erro (status 2xx)
            setIsSent(true);
        } catch {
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
        <main className={styles.main}>

            <div className={styles.containerHat}>
                <h1 className={styles.hatTitle}>Fale Conosco</h1>
                <h2 className={styles.hatSubtitle}>
                    Suas opiniões, sugestões de pauta e dúvidas são fundamentais para nosso trabalho.
                </h2>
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
    );
}
```

---

## Explicação detalhada de cada passo

### Passo 1 — Por que criar o estado `const [isSent, setIsSent] = useState(false)`?
O React Hook Form já possui `formState.isSubmitSuccessful`, mas existe uma armadilha documentada: **quando `reset()` é executado, ele zera `isSubmitSuccessful` de volta para `false`**.
- Se você dependesse apenas de `isSubmitSuccessful` para mostrar a tela de sucesso, assim que o `useEffect` rodasse `reset()`, a tela de confirmação sumiria no mesmo milissegundo.
- Usando `isSent` em paralelo:
  1. `isSubmitSuccessful` dispara o `reset()` no `useEffect` (limpando o formulário).
  2. `isSent` permanece `true` até o usuário clicar em **"Enviar outra mensagem"**, quando então o formulário volta à tela já completamente limpo.

### Passo 2 — `reset`, `setError`, `isSubmitting` e `isSubmitSuccessful` no `useForm`
Desestruturamos dois métodos e três estados do `useForm`:
- **`reset`**: restaura todos os campos registrados para os valores definidos em `defaultValues` (`""` em todos os campos).
- **`setError`**: permite registrar manualmente um erro no `formState.errors` (usado aqui para erros de API em `root.serverError`).
- **`isSubmitting`**: fica `true` automaticamente enquanto a função `async onSubmit` estiver aguardando o `await sendMessage(data)` e volta para `false` quando a Promise termina (com sucesso ou erro).
- **`isSubmitSuccessful`**: só vira `true` quando `onSubmit` termina **sem lançar exceção** e sem chamar `setError`.

### Passo 3 — Tratamento de erro em `onSubmit` com `try/catch`
Em [api.ts](file:///home/junior-martins/Projetos/siteFrontend/src/services/api.ts#L11-L21), a função `sendMessage` faz `throw error` caso o Axios falhe.
- Por padrão, `handleSubmit` **não** captura erros lançados dentro do `onSubmit`.
- Ao envolver `await sendMessage(data)` com `try/catch`:
  - **Se o backend gravar no banco e responder `200`/`201`**: executa `setIsSent(true)`.
  - **Se der erro de rede, CORS ou erro `4xx`/`5xx`**: cai no `catch`, chama `setError("root.serverError", ...)` e **não** muda `isSent` para `true`. Além disso, como houve erro via `setError`, `isSubmitSuccessful` fica `false`, garantindo que **o formulário não seja apagado** e o usuário não perca o texto que escreveu.

### Passo 4 — Por que chamar `reset()` dentro do `useEffect` (e não dentro do `onSubmit`)?
Na documentação oficial do React Hook Form (`useForm > reset`):
- `handleSubmit` atualiza os estados internos (`isSubmitted`, `isSubmitSuccessful`, `submitCount`) **depois** que `onSubmit` retorna.
- Chamar `reset()` dentro de `onSubmit` pode limpar os valores antes de `handleSubmit` finalizar a atualização de estado.
- A forma recomendada é observar `isSubmitSuccessful` em um `useEffect`:
  ```tsx
  useEffect(() => {
      if (isSubmitSuccessful) {
          reset();
      }
  }, [isSubmitSuccessful, reset]);
  ```
- Como `defaultValues` foi definido no `useForm`, chamar `reset()` sem argumentos limpa todos os campos (inclusive o `<select>`, que volta para `""`, exibindo novamente `"Selecione uma opção"`).

### Passo 5 — Renderização condicional (`isSent ? ... : ...`)
Dentro de `.sectionCard`:
- Quando `isSent` é `true`, o `<form>` é desmontado e dá lugar ao bloco `.successBox` com `role="status"` (boa prática de acessibilidade para avisar leitores de tela sem interromper bruscamente).
- Quando o usuário clica em **"Enviar outra mensagem"**, `onClick={() => setIsSent(false)}` remonta o `<form>` já resetado pelo `reset()`.

### Passo 6 — Melhorias extras incluídas no JSX do formulário
- **`noValidate` no `<form>`**: evita que balões nativos do navegador disputem com as mensagens de validação do Zod.
- **`htmlFor` + `id` em todos os campos**: clicar na `<label>` foca automaticamente o campo correspondente (melhora usabilidade e acessibilidade).
- **`aria-invalid={errors.campo ? "true" : "false"}`** e **`{errors.campo && <p role="alert">...</p>}`**: segue o padrão oficial de acessibilidade do React Hook Form e só renderiza o `<p>` no DOM quando há erro real.
- **`disabled={isSubmitting}` no `<Button>`**: impede que o usuário envie a mesma mensagem várias vezes enquanto o banco de dados ainda está processando.

---

## CSS complementar sugerido — `src/pages/contato.module.css`

Para estilizar o card de sucesso (`.successBox`), a mensagem de erro do servidor (`.serverError`) e o estado desabilitado do botão (`:disabled`) dentro do [contato.module.css](file:///home/junior-martins/Projetos/siteFrontend/src/pages/contato.module.css) mantendo a paleta **Dark Waters** ([global.css](file:///home/junior-martins/Projetos/siteFrontend/src/global.css)):

```css
/* ---------- Card de Confirmação (Opção 2) ---------- */
.successBox {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
    padding: 2rem 1rem;
}

.successIcon {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: rgba(91, 192, 190, 0.15);
    color: var(--color-accent);
    font-size: 1.75rem;
}

.successBox h3 {
    font-size: 1.5rem;
    color: var(--color-text);
}

.successBox p {
    max-width: 42ch;
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--color-text-muted);
}

.successBox button {
    height: auto;
    padding: 0.7rem 1.5rem;
    margin-top: 0.5rem;
}

/* ---------- Erro geral do servidor ---------- */
.serverError {
    padding: 0.75rem 1rem;
    border: 1px solid rgba(248, 113, 113, 0.4);
    border-radius: 0.45rem;
    background-color: rgba(248, 113, 113, 0.1);
    color: #f87171;
    font-size: 0.875rem;
    line-height: 1.4;
}

/* ---------- Estado enviando do botão ---------- */
.sectionCard button:disabled {
    opacity: 0.65;
    cursor: not-allowed;
}
```

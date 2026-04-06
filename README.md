# RB Papéis de Parede (Site)

Site em React + Vite com formulário de contato integrado ao Supabase e envio de email por Edge Function.

## Contato (Email sem abrir app)

- A página de contato salva a solicitação na tabela `orcamentos` (Supabase) e tenta enviar um email via Edge Function `send-contact-email`.
- O WhatsApp continua disponível como alternativa prioritária.

### Configurar Edge Function (Supabase)

Pré-requisitos:
- Projeto Supabase criado
- Tabelas/migrations aplicadas (inclui `orcamentos`)
- Supabase CLI instalada na sua máquina

1) Criar/usar o arquivo `supabase/config.toml` (já está no repositório) com:
   - `[functions.send-contact-email]`
   - `verify_jwt = false` (necessário para funcionar sem login)

2) Definir variáveis de ambiente da Function no painel do Supabase (Edge Functions → Secrets):
   - `RESEND_API_KEY`: chave da Resend
   - `CONTACT_TO_EMAIL`: email que vai receber (ex: `contato@rbpapeis.com.br`)
   - `CONTACT_FROM_EMAIL`: remetente válido/verificado na Resend

3) Deploy da function:
   - `supabase functions deploy send-contact-email`

Observação: se a function não estiver deployada ou sem secrets, o site continua registrando o orçamento e mostra um aviso de que o email pode estar indisponível.
## visualização do site
- mudei mais umas coisas no site:
https://rbpapeisdeparede.vercel.app/

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Supabase (DB + Edge Functions)

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  extends: [
    // other configs...
    // Enable lint rules for React
    reactX.configs['recommended-typescript'],
    // Enable lint rules for React DOM
    reactDom.configs.recommended,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

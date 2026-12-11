# RB Papéis de Parede — Site Institucional

Site institucional para a **RB Papéis de Parede**, empresa de instalação profissional de papel de parede em São Paulo e região metropolitana.

🌐 **[rbpapeisdeparede.com.br](https://rbpapeisdeparede.com.br)**

---

## Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Supabase (banco de dados, autenticação, edge functions)
- **Email**: Resend com domínio próprio verificado
- **Hospedagem**: Vercel (deploy automático via GitHub)
- **Domínio**: registro.br

---

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com hero, serviços e CTA |
| `/servicos` | Detalhes dos serviços oferecidos |
| `/portfolio` | Galeria de trabalhos realizados |
| `/loja` | Loja digital com produtos e orçamento via WhatsApp |
| `/experimentar` | Simulador das estampas da loja em uma sala 3D |
| `/contato` | Formulário de contato com envio de email |
| `/admin` | Painel administrativo (acesso restrito) |

---

## Funcionalidades

- Formulário de contato com envio de email via Resend
- Rate limiting por IP (2/hora, 5/dia)
- Honeypot anti-spam
- Validação de email com Abstract API
- Painel admin com upload de fotos para o portfólio
- SEO completo: meta tags, Open Graph, JSON-LD LocalBusiness
- HTTPS com certificado automático via Vercel

---

## Variáveis de Ambiente

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SITE_URL=
```

### Supabase Edge Function Secrets

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
ABSTRACT_API_KEY=
```

---

## Rodar localmente

```bash
npm install
npm run dev
```

---

## Deploy

Push para `main` dispara deploy automático na Vercel.

```bash
git push origin main
```

---

Desenvolvido por **Daniel Ceragioli**

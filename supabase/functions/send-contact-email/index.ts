import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type Payload = {
  nome: string;
  email: string;
  telefone: string;
  tipo_servico: string;
  metragem?: string | null;
  mensagem: string;
};

function serviceLabel(tipo_servico: string) {
  if (tipo_servico === 'residencial') return 'Instalação Residencial';
  if (tipo_servico === 'comercial') return 'Instalação Comercial';
  if (tipo_servico === 'personalizado') return 'Papel Personalizado';
  if (tipo_servico === 'outro') return 'Outro';
  return tipo_servico;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const toEmail = Deno.env.get('CONTACT_TO_EMAIL') ?? 'contato@rbpapeis.com.br';
    const fromEmail =
      Deno.env.get('CONTACT_FROM_EMAIL') ?? 'RB Papéis de Parede <onboarding@resend.dev>';

    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'Missing RESEND_API_KEY' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const payload = (await req.json()) as Payload;
    const label = serviceLabel(payload.tipo_servico);

    const subject = `Novo contato - ${label}`;
    const text = [
      'Nova solicitação pelo site',
      '',
      `Serviço: ${label}`,
      payload.metragem ? `Metragem aproximada: ${payload.metragem} m²` : null,
      '',
      `Nome: ${payload.nome}`,
      `Telefone: ${payload.telefone}`,
      `Email: ${payload.email}`,
      '',
      'Mensagem:',
      payload.mensagem,
    ]
      .filter(Boolean)
      .join('\n');

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text,
        reply_to: payload.email,
      }),
    });

    const resendBody = await resendResponse.json().catch(() => null);

    if (!resendResponse.ok) {
      return new Response(JSON.stringify({ error: 'Failed to send email', details: resendBody }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, details: resendBody }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Unexpected error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

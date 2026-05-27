import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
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
  _hp?: string;
};

function serviceLabel(tipo: string) {
  const map: Record<string, string> = {
    residencial: 'Instalação Residencial',
    comercial: 'Instalação Comercial',
    personalizado: 'Papel Personalizado',
    outro: 'Outro',
  };
  return map[tipo] ?? tipo;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getClientIp(req: Request) {
  return (
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    'unknown'
  );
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
    const abstractApiKey = Deno.env.get('ABSTRACT_API_KEY');

    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'Missing RESEND_API_KEY' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    // Rate limiting por IP
    const clientIp = getClientIp(req);
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

    const [{ count: hourCount }, { count: dayCount }] = await Promise.all([
      supabase
        .from('rate_limits')
        .select('*', { count: 'exact', head: true })
        .eq('ip', clientIp)
        .gte('created_at', oneHourAgo),
      supabase
        .from('rate_limits')
        .select('*', { count: 'exact', head: true })
        .eq('ip', clientIp)
        .gte('created_at', oneDayAgo),
    ]);

    if ((hourCount ?? 0) >= 2 || (dayCount ?? 0) >= 5) {
      return new Response(
        JSON.stringify({ error: 'Muitas tentativas. Tente novamente mais tarde.' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const payload = (await req.json()) as Payload;

    // Honeypot: bot preencheu o campo oculto
    if (payload._hp) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validação de formato de email
    if (!isValidEmail(payload.email)) {
      return new Response(JSON.stringify({ error: 'Email inválido.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verificação de email via Abstract API (opcional — só roda se o secret estiver configurado)
    if (abstractApiKey) {
      const verifyRes = await fetch(
        `https://emailvalidation.abstractapi.com/v1/?api_key=${abstractApiKey}&email=${encodeURIComponent(payload.email)}`,
      ).catch(() => null);

      if (verifyRes?.ok) {
        const data = await verifyRes.json().catch(() => null);
        if (data?.is_valid_format?.value === false || data?.is_mx_found?.value === false) {
          return new Response(
            JSON.stringify({ error: 'Email não encontrado. Verifique o endereço digitado.' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
          );
        }
      }
    }

    const label = serviceLabel(payload.tipo_servico);
    const text = [
      'Nova solicitação pelo site',
      '',
      `Serviço: ${label}`,
      payload.metragem ? `Metragem aproximada: ${payload.metragem} m²` : null,
      '',
      `Nome: ${payload.nome}`,
      `Telefone: ${payload.telefone}`,
      `Email: ${payload.email}`,
      `IP: ${clientIp}`,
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
        subject: `Novo contato - ${label}`,
        text,
        reply_to: payload.email,
      }),
    });

    const resendBody = await resendResponse.json().catch(() => null);

    if (!resendResponse.ok) {
      return new Response(JSON.stringify({ error: 'Falha ao enviar email.', details: resendBody }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Registra o hit de rate limit apenas após envio bem-sucedido
    await supabase.from('rate_limits').insert({ ip: clientIp });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Erro inesperado.' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

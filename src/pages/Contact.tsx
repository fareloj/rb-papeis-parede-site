import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from '@heroicons/react/24/solid';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';

// Form validation schema
const contactSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  telefone: z.string().min(10, 'Telefone inválido'),
  tipo_servico: z.string().min(1, 'Selecione um tipo de serviço'),
  metragem: z.string().optional(),
  mensagem: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const EMAIL_DOMAINS = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com.br'];
const RATE_LIMIT_KEY = 'rb_contact_count';
const RATE_LIMIT_MAX = 2;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

function getRateLimitCount(): number {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return 0;
    const { count, firstAt } = JSON.parse(raw);
    if (Date.now() - firstAt > RATE_LIMIT_WINDOW_MS) {
      localStorage.removeItem(RATE_LIMIT_KEY);
      return 0;
    }
    return count ?? 0;
  } catch { return 0; }
}

function incrementRateLimit(): number {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const prev = raw ? JSON.parse(raw) : null;
    const firstAt = prev && Date.now() - prev.firstAt <= RATE_LIMIT_WINDOW_MS ? prev.firstAt : Date.now();
    const count = (prev && Date.now() - prev.firstAt <= RATE_LIMIT_WINDOW_MS ? prev.count : 0) + 1;
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count, firstAt }));
    return count;
  } catch { return 1; }
}

function formatPhone(value: string) {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [emailDispatchError, setEmailDispatchError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [submitCount, setSubmitCount] = useState(() => getRateLimitCount());
  const [showRateLimitMsg, setShowRateLimitMsg] = useState(false);
  const isRateLimited = submitCount >= RATE_LIMIT_MAX;
  const whatsappNumber = '5511973920342';
  const contactEmail = 'contato@rbpapeisdeparede.com.br';

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const emailValue = watch('email') ?? '';

  useEffect(() => {
    const atIdx = emailValue.indexOf('@');
    if (atIdx === -1) { setEmailSuggestions([]); return; }
    const local = emailValue.slice(0, atIdx);
    const partial = emailValue.slice(atIdx + 1).toLowerCase();
    if (!local) { setEmailSuggestions([]); return; }
    const matches = EMAIL_DOMAINS.filter((d) => d.startsWith(partial) && d !== partial);
    setEmailSuggestions(matches.map((d) => `${local}@${d}`));
  }, [emailValue]);

  const onSubmit = async (data: ContactFormData) => {
    setError(null);
    setIsSubmitting(true);
    setEmailDispatchError(false);

    if (!supabase) {
      setIsSubmitting(false);
      setError('O sistema de contato ainda não foi configurado no servidor local. Por favor, chame no WhatsApp.');
      return;
    }

    try {
      const { error: insertError } = await supabase.from('orcamentos').insert([
        {
          nome_cliente: data.nome,
          email_cliente: data.email,
          telefone_cliente: data.telefone,
          mensagem: `[Serviço: ${data.tipo_servico}] ${data.mensagem}`,
          metragem: data.metragem ? parseFloat(data.metragem) : null,
          status: 'pendente',
        },
      ]);

      if (insertError) throw insertError;

      try {
        const { error: functionError } = await supabase.functions.invoke('send-contact-email', {
          body: {
            nome: data.nome,
            email: data.email,
            telefone: data.telefone,
            tipo_servico: data.tipo_servico,
            metragem: data.metragem ?? null,
            mensagem: data.mensagem,
            _hp: honeypot,
          },
        });

        if (functionError) {
          setEmailDispatchError(true);
        }
      } catch {
        setEmailDispatchError(true);
      }

      setIsSuccess(true);
      setSubmitCount(incrementRateLimit());
      reset();

      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Error sending contact message:', err);
      const rawMessage = typeof (err as any)?.message === 'string' ? (err as any).message : '';
      const msg = rawMessage.toLowerCase();

      if (msg.includes('relation') && msg.includes('orcamentos') && msg.includes('does not exist')) {
        setError('O sistema de contato ainda não foi configurado no servidor. Por favor, chame no WhatsApp.');
      } else if (msg.includes('invalid jwt') || msg.includes('jwt')) {
        setError('O sistema de envio ainda não está liberado no servidor. Por favor, chame no WhatsApp.');
      } else if (msg.includes('failed to fetch') || msg.includes('network')) {
        setError('Sem conexão com o servidor no momento. Tente novamente ou chame no WhatsApp.');
      } else {
        setError('Ocorreu um erro ao enviar sua solicitação. Tente novamente ou chame no WhatsApp.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-[15px] text-slate-700">
      {/* Hero Header */}
      <div className="bg-blue-950 text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-300">Contato</p>
          <h1 className="text-3xl font-bold mb-4 sm:text-4xl">Solicite seu orçamento</h1>
          <p className="text-base leading-7 text-blue-100 max-w-2xl mx-auto sm:text-lg">
            Estamos prontos para atender seu projeto. Solicite um orçamento ou tire suas dúvidas.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-blue-800 mb-8">Informações de Contato</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-md shadow-sm">
                  <PhoneIcon className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Telefone / WhatsApp</h3>
                  <a
                    className="text-gray-600 hover:text-blue-800"
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá, Robson! Gostaria de falar com você.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    (11) 97392-0342
                  </a>
                  <p className="text-sm text-gray-500 mt-1">Segunda a Sexta: 9h às 18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-md shadow-sm">
                  <EnvelopeIcon className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600">{contactEmail}</p>
                  <p className="text-sm text-gray-500 mt-1">Respondemos em até 24h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-md shadow-sm">
                  <MapPinIcon className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Localização</h3>
                  <p className="text-gray-600">São Paulo - SP</p>
                  <p className="text-sm text-gray-500 mt-1">Atendemos toda a região metropolitana</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá, Robson! Gostaria de solicitar um orçamento.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="whatsapp" className="w-full flex items-center justify-center gap-2">
                  <ChatBubbleLeftRightIcon className="w-4 h-4" />
                  Falar no WhatsApp (Recomendado)
                </Button>
              </a>
              <p className="text-sm text-gray-500 mt-3">
                Atendimento mais rápido via WhatsApp. Se preferir, você também pode enviar a solicitação pelo formulário ao lado.
              </p>
            </div>

            <div className="mt-12 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900">Como agilizar o atendimento</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>Envie fotos da parede ou do ambiente.</li>
                <li>Informe largura e altura aproximadas.</li>
                <li>Conte se já tem o papel comprado ou se precisa de indicação.</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-md">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Solicitar orçamento</h2>
            
            {isSuccess ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-800 mb-2">Mensagem enviada!</h3>
                <p className="text-green-700">
                  Recebemos sua solicitação com sucesso. Em breve entraremos em contato.
                </p>
                {emailDispatchError && (
                  <p className="text-sm text-green-800/80 mt-3">
                    Observação: no momento, o envio automático por email pode estar indisponível. Sua solicitação foi registrada normalmente.
                  </p>
                )}
                <Button 
                  variant="outline" 
                  className="mt-6"
                  onClick={() => setIsSuccess(false)}
                >
                  Enviar nova mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input
                      {...register('nome')}
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="Seu nome"
                    />
                    {errors.nome && <p className="mt-1 text-sm text-red-500">{errors.nome.message}</p>}
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      {...register('email')}
                      type="text"
                      inputMode="email"
                      autoComplete="off"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="seu@email.com"
                      onBlur={() => setTimeout(() => setEmailSuggestions([]), 150)}
                    />
                    {emailSuggestions.length > 0 && (
                      <ul className="absolute z-10 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                        {emailSuggestions.map((s) => (
                          <li
                            key={s}
                            className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-50 text-slate-700"
                            onMouseDown={() => { setValue('email', s, { shouldValidate: true }); setEmailSuggestions([]); }}
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
                    <input
                      {...register('telefone')}
                      type="tel"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="(11) 99999-9999"
                      onChange={(e) => {
                        const formatted = formatPhone(e.target.value);
                        setValue('telefone', formatted, { shouldValidate: true });
                        e.target.value = formatted;
                      }}
                    />
                    {errors.telefone && <p className="mt-1 text-sm text-red-500">{errors.telefone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Metragem Aproximada (m²)</label>
                    <input
                      {...register('metragem')}
                      type="number"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="Ex: 15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Serviço</label>
                  <select
                    {...register('tipo_servico')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="residencial">Instalação Residencial</option>
                    <option value="comercial">Instalação Comercial</option>
                    <option value="personalizado">Papel Personalizado</option>
                    <option value="outro">Outro</option>
                  </select>
                  {errors.tipo_servico && <p className="mt-1 text-sm text-red-500">{errors.tipo_servico.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea
                    {...register('mensagem')}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="Descreva seu projeto ou dúvida..."
                  ></textarea>
                  {errors.mensagem && <p className="mt-1 text-sm text-red-500">{errors.mensagem.message}</p>}
                </div>

                {/* Campo armadilha para bots — invisível para humanos */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md">
                    {error}
                  </div>
                )}

                {!isSupabaseConfigured && (
                  <div className="p-3 bg-amber-50 text-amber-800 text-sm rounded-md">
                    Formulário indisponível no ambiente local sem as chaves do Supabase. Use o WhatsApp para solicitar orçamento.
                  </div>
                )}

                {isRateLimited ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowRateLimitMsg(true)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gray-300 text-gray-500 cursor-not-allowed text-sm font-medium"
                    >
                      <EnvelopeIcon className="w-4 h-4" />
                      Enviar por Email
                    </button>
                    {showRateLimitMsg && (
                      <p className="mt-2 text-sm text-center text-amber-700">
                        Limite de envios atingido. Tente novamente mais tarde ou{' '}
                        <a
                          href={`https://wa.me/${whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-medium"
                        >
                          fale pelo WhatsApp
                        </a>.
                      </p>
                    )}
                  </div>
                ) : (
                  <Button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2"
                    disabled={isSubmitting}
                  >
                    <EnvelopeIcon className="w-4 h-4" />
                    {isSubmitting ? 'Enviando...' : 'Enviar por Email'}
                  </Button>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

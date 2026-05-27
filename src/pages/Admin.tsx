import React, { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  ArrowUpTrayIcon,
  TrashIcon,
  ArrowRightOnRectangleIcon,
  PhotoIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/solid';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
const MAX_SIZE_MB = 10;

interface GaleriaFoto {
  id: string;
  url_imagem: string;
  nome_arquivo: string;
  created_at: string;
}

const Admin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginError, setLoginError] = useState('');

  const [fotos, setFotos] = useState<GaleriaFoto[]>([]);
  const [loadingFotos, setLoadingFotos] = useState(false);

  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) fetchFotos();
  }, [session]);

  const fetchFotos = async () => {
    if (!supabase) return;
    setLoadingFotos(true);
    const { data } = await supabase
      .from('galeria_fotos')
      .select('*')
      .order('created_at', { ascending: false });
    setFotos(data ?? []);
    setLoadingFotos(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError('Email ou senha incorretos.');
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setPreview(null);
    setFile(null);
    setFotos([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFileError('');
    setUploadSuccess(false);

    if (!ALLOWED_TYPES.includes(selected.type)) {
      setFileError('Formato inválido. Use JPG, PNG, WEBP ou HEIC.');
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setFileError(`Arquivo muito grande. Máximo ${MAX_SIZE_MB}MB.`);
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file || !supabase) return;
    setUploading(true);
    setUploadProgress(0);

    // UUID como nome do arquivo — previne path traversal e colisões
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
    const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'heic'].includes(ext) ? ext : 'jpg';
    const fileName = `${crypto.randomUUID()}.${safeExt}`;

    // Simulação de progresso (Storage não expõe progresso nativo no JS SDK)
    const progressInterval = setInterval(() => {
      setUploadProgress((p) => Math.min(p + 15, 85));
    }, 200);

    const { error: storageError } = await supabase.storage
      .from('portfolio')
      .upload(fileName, file, { contentType: file.type, upsert: false });

    clearInterval(progressInterval);

    if (storageError) {
      setFileError('Erro ao enviar a foto. Tente novamente.');
      setUploading(false);
      setUploadProgress(0);
      return;
    }

    const { data: urlData } = supabase.storage.from('portfolio').getPublicUrl(fileName);
    const publicUrl = urlData.publicUrl;

    // Inserção parametrizada via Supabase JS — sem SQL direto
    const { error: insertError } = await supabase.from('galeria_fotos').insert({
      url_imagem: publicUrl,
      nome_arquivo: fileName,
    });

    if (insertError) {
      // Rollback: remove o arquivo do storage se o insert falhou
      await supabase.storage.from('portfolio').remove([fileName]);
      setFileError('Erro ao salvar a foto. Tente novamente.');
      setUploading(false);
      setUploadProgress(0);
      return;
    }

    setUploadProgress(100);
    setUploadSuccess(true);
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
    await fetchFotos();
    setTimeout(() => setUploadProgress(0), 1000);
    setUploading(false);
  };

  const handleDelete = async (foto: GaleriaFoto) => {
    if (!supabase) return;
    if (!window.confirm('Remover esta foto do portfólio?')) return;
    setDeletingId(foto.id);

    await supabase.storage.from('portfolio').remove([foto.nome_arquivo]);
    await supabase.from('galeria_fotos').delete().eq('id', foto.id);

    setFotos((prev) => prev.filter((f) => f.id !== foto.id));
    setDeletingId(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-800" />
      </div>
    );
  }

  if (!supabase) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <p className="text-red-600 text-sm">Supabase não configurado.</p>
      </div>
    );
  }

  // ── TELA DE LOGIN ──────────────────────────────────────────────
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-slate-200 shadow-md p-8">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-1">RB Papéis de Parede</p>
            <h1 className="text-2xl font-bold text-blue-900">Área restrita</h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-md text-sm transition-colors"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ── PAINEL ADMIN ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Topbar */}
      <div className="bg-blue-950 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-blue-300 uppercase tracking-widest">RB Papéis de Parede</p>
          <h1 className="font-bold text-lg leading-tight">Portfólio</h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-blue-200 hover:text-white transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          Sair
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">

        {/* Upload */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-blue-900 text-lg mb-4 flex items-center gap-2">
            <ArrowUpTrayIcon className="w-5 h-5" />
            Enviar nova foto
          </h2>

          <div
            className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
            onClick={() => inputRef.current?.click()}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-md object-contain" />
            ) : (
              <div className="space-y-2 text-slate-500">
                <PhotoIcon className="w-12 h-12 mx-auto text-slate-300" />
                <p className="text-sm font-medium">Toque para selecionar uma foto</p>
                <p className="text-xs">JPG, PNG, WEBP ou HEIC · Máximo 10MB</p>
              </div>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic"
            className="hidden"
            onChange={handleFileChange}
          />

          {fileError && <p className="mt-2 text-sm text-red-600">{fileError}</p>}

          {uploadProgress > 0 && (
            <div className="mt-3">
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1 text-right">{uploadProgress}%</p>
            </div>
          )}

          {uploadSuccess && (
            <p className="mt-2 text-sm text-green-600 font-medium">Foto enviada com sucesso!</p>
          )}

          {file && !uploading && (
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleUpload}
                className="flex-1 bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-md text-sm transition-colors"
              >
                Enviar foto
              </button>
              <button
                onClick={() => { setFile(null); setPreview(null); setFileError(''); if (inputRef.current) inputRef.current.value = ''; }}
                className="px-4 py-2 border border-slate-300 text-slate-600 rounded-md text-sm hover:bg-slate-100 transition-colors"
              >
                Cancelar
              </button>
            </div>
          )}

          {uploading && (
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-800" />
              Enviando...
            </div>
          )}
        </section>

        {/* Galeria */}
        <section>
          <h2 className="font-bold text-blue-900 text-lg mb-4 flex items-center gap-2">
            <PhotoIcon className="w-5 h-5" />
            Fotos no portfólio ({fotos.length})
          </h2>

          {loadingFotos ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-800" />
            </div>
          ) : fotos.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-8">Nenhuma foto enviada ainda.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {fotos.map((foto, index) => (
                <div key={foto.id} className="relative group rounded-lg overflow-hidden bg-slate-200 aspect-square">
                  <img
                    src={foto.url_imagem}
                    alt="Foto do portfólio"
                    className="w-full h-full object-cover cursor-pointer"
                    loading="lazy"
                    onClick={() => setLightboxIndex(index)}
                  />
                  <button
                    onClick={() => handleDelete(foto)}
                    disabled={deletingId === foto.id}
                    className="absolute top-1.5 right-1.5 bg-red-600/90 hover:bg-red-700 text-white p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                    title="Remover foto"
                  >
                    {deletingId === foto.id
                      ? <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      : <TrashIcon className="w-4 h-4" />
                    }
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-md z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <XMarkIcon className="w-7 h-7" />
          </button>

          <button
            className="absolute left-4 bg-black/50 text-white p-3 rounded-md z-10 hover:bg-black/70"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + fotos.length) % fotos.length); }}
          >
            <ChevronLeftIcon className="w-7 h-7" />
          </button>

          <button
            className="absolute right-4 bg-black/50 text-white p-3 rounded-md z-10 hover:bg-black/70"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % fotos.length); }}
          >
            <ChevronRightIcon className="w-7 h-7" />
          </button>

          <img
            src={fotos[lightboxIndex].url_imagem}
            alt="Foto ampliada"
            className="max-w-full max-h-[90vh] object-contain rounded-lg select-none"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-4 bg-black/50 text-white text-sm px-4 py-1.5 rounded-md">
            {lightboxIndex + 1} / {fotos.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;

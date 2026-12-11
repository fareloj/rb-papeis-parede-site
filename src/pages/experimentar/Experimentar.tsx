import { useEffect, useRef, useState } from 'react';
import { ArrowPathIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { Link, useSearchParams } from 'react-router-dom';
import { wallpapers, type Wallpaper } from '../../config/catalog';
import { createApplicationRenderer, duration, loadWallpaper } from './application';
import './experimentar.css';

type ApplicationStatus = 'loading' | 'applying' | 'ready' | 'error';

export default function Experimentar() {
  const [params, setParams] = useSearchParams();
  const paper = wallpapers.find(item => item.slug === params.get('papel')) ?? wallpapers[0];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appliedOnce = useRef(false);
  const userSelected = useRef(false);
  const [replays, setReplays] = useState(0);
  const [status, setStatus] = useState<ApplicationStatus>('loading');

  useEffect(() => window.scrollTo(0, 0), []);

  useEffect(() => {
    const context = canvasRef.current?.getContext('2d');
    if (!context) {
      setStatus('error');
      return;
    }

    let cancelled = false;
    let frame = 0;
    const render = createApplicationRenderer(context);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStatus('loading');

    loadWallpaper(context, paper).then(pattern => {
      if (cancelled) return;

      const finish = () => {
        render(pattern, Infinity);
        appliedOnce.current = true;
        setStatus('ready');
      };

      if ((!appliedOnce.current && !userSelected.current && replays === 0) || reducedMotion.matches) {
        finish();
        return;
      }

      setStatus('applying');
      const start = performance.now();
      render(pattern, 0);
      const advance = (now: number) => {
        if (now - start >= duration || reducedMotion.matches) {
          finish();
          return;
        }
        render(pattern, now - start);
        frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
    }).catch(() => {
      if (!cancelled) {
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
        setStatus('error');
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [paper, replays]);

  function selectPaper(item: Wallpaper) {
    userSelected.current = true;
    if (item === paper) setReplays(count => count + 1);
    else setParams(current => {
      const next = new URLSearchParams(current);
      next.set('papel', item.slug);
      return next;
    }, { preventScrollReset: true });
  }

  const whatsapp = 'https://wa.me/5511973920342?text=' + encodeURIComponent(
    `Olá, Robson! Gostaria de um orçamento para instalar papel de parede. Experimentei a ${paper.nome} no site.`,
  );

  const statusMessage = {
    loading: 'Carregando ' + paper.nome + '…',
    applying: 'Aplicando ' + paper.nome + '…',
    ready: paper.nome + ' aplicada.',
    error: 'Não foi possível carregar a prévia. Tente de novo.',
  }[status];

  return (
    <section className="experiment" aria-labelledby="experiment-title">
      <div className="experiment-inner">
        <div className="experiment-intro">
          <h1 id="experiment-title">Experimente <span>na parede.</span></h1>
          <p>Escolha um papel da nossa loja e veja como ele fica aplicado nesta sala 3D.</p>
        </div>
        <div className="experiment-studio">
          <figure className="experiment-room" aria-busy={status === 'loading' || status === 'applying'}>
            <img src="/experimentar/sala.jpg" alt="" fetchPriority="high" width="1280" height="790" />
            <canvas ref={canvasRef} width="1280" height="790" role="img"
              aria-label={status === 'ready' ? 'Sala 3D com ' + paper.nome + ' aplicada na parede' : 'Parede da sala 3D'} />
            <img src="/experimentar/moveis.png" alt="" width="1280" height="790" />
            <figcaption>Simulação em ambiente 3D</figcaption>
          </figure>
          <div className="experiment-controls">
            <h2>Escolha o papel</h2>
            <div className="experiment-patterns" role="group" aria-label="Papéis de parede da loja">
              {wallpapers.map(item => (
                <button className="experiment-pattern" key={item.id} type="button"
                  aria-pressed={item === paper} onClick={() => selectPaper(item)}>
                  <img src={item.url_imagem} alt="" width="46" height="42" />
                  <span>{item.nome}</span>
                  <span className="experiment-dot" aria-hidden="true" />
                </button>
              ))}
            </div>
            <p className={status === 'ready' ? 'sr-only' : 'experiment-status'} role="status">{statusMessage}</p>
            <div className="experiment-actions">
              <button type="button" className="experiment-replay" onClick={() => setReplays(count => count + 1)}>
                <ArrowPathIcon aria-hidden="true" />
                {status === 'error' ? 'Tentar de novo' : 'Ver aplicação de novo'}
              </button>
              <a href={whatsapp} className="experiment-quote" target="_blank" rel="noopener noreferrer">
                Orçar pelo WhatsApp <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="experiment-note">
          <p>As fotos são do catálogo da RB. A iluminação e a escala da estampa são aproximadas.</p>
          <Link to="/loja">Ver os produtos na loja</Link>
        </div>
      </div>
    </section>
  );
}

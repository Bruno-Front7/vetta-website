import React, { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';

export default function App() {
  const navRef = useRef(null);
  const splineWrapperRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 50) {
        navRef.current.classList.add('scrolled');
      } else {
        navRef.current.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!splineWrapperRef.current) return;

    const element = splineWrapperRef.current;

    const onWheel = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const onContextMenu = (event) => {
      event.preventDefault();
    };

    element.addEventListener('wheel', onWheel, { capture: true, passive: false });
    element.addEventListener('contextmenu', onContextMenu);

    return () => {
      element.removeEventListener('wheel', onWheel, { capture: true, passive: false });
      element.removeEventListener('contextmenu', onContextMenu);
    };
  }, []);

  const handleSplineLoad = (app) => {
    app.setZoom(0.08);
  };

  const resetSplineTransform = () => {
    if (!splineWrapperRef.current) return;
    splineWrapperRef.current.style.transform = 'translate(0px, 0px) scale(1) rotate(0deg)';
  };

  const handleSplinePointerMove = (event) => {
    if (!splineWrapperRef.current) return;
    const rect = splineWrapperRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    splineWrapperRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.02) rotate(${x * 0.15}deg)`;
  };

  const handleSplinePointerLeave = () => {
    resetSplineTransform();
  };

  const handleSplinePointerDown = (event) => {
    if (event.button === 2) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (!splineWrapperRef.current) return;
    splineWrapperRef.current.style.transform = 'translate(0px, 0px) scale(0.98) rotate(0deg)';
  };

  const handleSplinePointerUp = () => {
    if (!splineWrapperRef.current) return;
    splineWrapperRef.current.style.transform = 'translate(0px, 0px) scale(1.01) rotate(0deg)';
  };

  return (
    <>
      <nav id="navbar" ref={navRef}>
        <div className="logo">Vetta</div>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#vantagens">Vantagens</a>
          <a href="#equipe">Equipe</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>

      <header id="hero">
        <div className="hero-content">
          <h1>A Instituição por trás do seu Legado</h1>
          <p>
            Muito além de um serviço, o Vetta é o porto seguro para o patrimônio de elite. Combinamos a custódia inabalável do Private Banking tradicional com a agilidade de um banco digital de alta performance
          </p>
          <a href="#vantagens" className="btn-gold">
            Inicie sua Relação Bancária
          </a>
        </div>

        <div
          className="spline-container"
          ref={splineWrapperRef}
          onPointerMove={handleSplinePointerMove}
          onPointerLeave={handleSplinePointerLeave}
          onPointerDown={handleSplinePointerDown}
          onPointerUp={handleSplinePointerUp}
        >
          <Spline
            scene="https://prod.spline.design/TjRt8H-vhOpJjwhC/scene.splinecode"
            className="spline-component"
            onLoad={handleSplineLoad}
          />
        </div>
      </header>

      <section id="sobre">
        <h2 className="section-title">A Fortaleza do Seu Legado</h2>
        <div className="gallery-grid">
          <div className="image-box">
            <img src="./src/images/Gemini_Generated_Image_jvg2gwjvg2gwjvg2.png" alt="Sede Vetta Private Banking" />
            <div className="image-overlay">
              <h3>Tradição &amp; Solidez</h3>
              <p>
                Nossa sede monumental reflete a segurança e a discrição que aplicamos na gestão de
                cada portfólio.
              </p>
            </div>
          </div>
          <div className="image-box">
            <img src="./src/images/Gemini_Generated_Image_gmz7epgmz7epgmz7.png" alt="Cliente Vetta" />
            <div className="image-overlay">
              <h3>Atendimento Sob Medida</h3>
              <p>
                Compreendemos que fortunas únicas exigem soluções e acessos verdadeiramente
                singulares.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="vantagens">
        <h2 className="section-title">O Símbolo do Poder</h2>
        <div className="gallery-grid">
          <div className="image-box">
            <img src="./src/images/Gemini_Generated_Image_y05a0yy05a0yy05a.png" alt="Cartão Vetta Frontal" />
            <div className="image-overlay">
              <h3>Design Masterpiece</h3>
              <p>
                Forjado com materiais raros, seu cartão Vetta não é apenas um meio de pagamento, é uma
                obra de arte assinada.
              </p>
            </div>
          </div>
          <div className="image-box">
            <img src="./src/images/Gemini_Generated_Image_3q5d2t3q5d2t3q5d.png" alt="Cartão Vetta Verso" />
            <div className="image-overlay">
              <h3>Acesso Ilimitado</h3>
              <p>
                Concierge 24/7 global, benefícios exclusivos em alta gastronomia, aviação executiva e
                hotelaria de luxo.
              </p>
            </div>
          </div>
          <div className="image-box">
            <img src="./src/images/Gemini_Generated_Image_j4qkqjj4qkqjj4qk.png" alt="Moeda Vetta" />
            <div className="image-overlay">
              <h3>Para os 0.01%</h3>
              <p>
                Nossos critérios são implacáveis. Admitimos apenas clientes que moldam o mundo à sua
                volta.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="equipe">
        <h2 className="section-title">Os Guardiões da Sua Riqueza</h2>
        <div className="gallery-grid single-column">
          <div className="image-box tall">
            <img src="./src/images/Gemini_Generated_Image_6vpbjd6vpbjd6vpb.png" alt="Equipe Vetta" />
            <div className="image-overlay">
              <h3>Mentes Brilhantes</h3>
              <p>
                Nossos bankers são cuidadosamente selecionados entre os melhores especialistas globais.
                Eles não apenas acompanham o mercado, eles o antecipam para proteger e multiplicar o seu
                capital.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="contact-section">
        <h2 className="section-title">Estabeleça Sua Aliança Institucional</h2>
        <p className="contact-description">
          A admissão ao Vetta ocorre estritamente por convite ou análise criteriosa de capital. Inicie o processo de qualificação para acessar nossa custódia exclusiva e serviços de elite.
        </p>
        <a href="/operacoes.html" target="_blank" rel="noopener noreferrer" className="btn-gold">
          SOLICITAR ABERTURA DE CONTA PRIVATE
        </a>
      </section>

      <footer>
        <p>
          &copy; 2026 Vetta Private Banking (Switzerland) AG. Todos os direitos reservados. O ápice da
          excelência.
        </p>
      </footer>
    </>
  );
}

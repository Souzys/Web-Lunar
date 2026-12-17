'use client';

import React, { useEffect, useRef } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ArrowLeft, Clock, Calendar, Share2, CheckCircle2, MessageCircle, ArrowUpRight, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';
import { BlogPostDetail, BLOG_POSTS_I18N } from '@/content/blogPostsData';
import { useLanguage } from '@/context/LanguageContext';

export function ArtigoClient({ post: initialPost }: { post: BlogPostDetail | null }) {
  useLenis();
  const { language } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const activePost = initialPost
    ? (BLOG_POSTS_I18N[language]?.[initialPost.slug] || initialPost)
    : null;

  // Obter outros artigos para a seção de recomendação no final
  const allPosts = Object.values(BLOG_POSTS_I18N[language] || {});
  const relatedPosts = allPosts.filter((p) => p.slug !== activePost?.slug).slice(0, 2);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [activePost?.slug]);

  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;

    gsap.set(glow, {
      x: typeof window !== 'undefined' ? window.innerWidth / 2 - 350 : 0,
      y: typeof window !== 'undefined' ? window.innerHeight / 3 - 350 : 0,
    });

    const xTo = gsap.quickTo(glow, 'x', { duration: 1.5, ease: 'power2.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 1.5, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX - 350);
      yTo(e.clientY - 350);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const labels = {
    pt: {
      backToBlog: 'Voltar para o Blog',
      notFound: 'Artigo não encontrado',
      authorBy: 'Publicado por',
      share: 'Compartilhar',
      copied: 'Link copiado!',
      relatedTitle: 'Continue lendo',
      ctaTitle: 'Quer tirar seu projeto do papel?',
      ctaDesc: 'Desenvolvemos sites, landing pages e sistemas sob medida com foco em autoridade e conversão rápida.',
      ctaBtn: 'Solicitar Orçamento',
      whatsappBtn: 'Falar no WhatsApp',
      conclusionTitle: 'Conclusão',
      faqTitle: 'Perguntas Frequentes',
      readArticle: 'Ler artigo',
    },
    en: {
      backToBlog: 'Back to Blog',
      notFound: 'Article not found',
      authorBy: 'Published by',
      share: 'Share',
      copied: 'Link copied!',
      relatedTitle: 'Keep reading',
      ctaTitle: 'Ready to launch your project?',
      ctaDesc: 'We build high-performance websites, landing pages, and systems tailored for business growth.',
      ctaBtn: 'Request a Proposal',
      whatsappBtn: 'Chat on WhatsApp',
      conclusionTitle: 'Conclusion',
      faqTitle: 'Frequently Asked Questions',
      readArticle: 'Read article',
    },
    es: {
      backToBlog: 'Volver al Blog',
      notFound: 'Artículo no encontrado',
      authorBy: 'Publicado por',
      share: 'Compartir',
      copied: '¡Enlace copiado!',
      relatedTitle: 'Sigue leyendo',
      ctaTitle: '¿Listo para lanzar tu proyecto?',
      ctaDesc: 'Desarrollamos sitios web, landing pages y sistemas a medida para impulsar tu crecimiento.',
      ctaBtn: 'Solicitar Cotización',
      whatsappBtn: 'Hablar por WhatsApp',
      conclusionTitle: 'Conclusión',
      faqTitle: 'Preguntas Frecuentes',
      readArticle: 'Leer artículo',
    },
  }[language];

  if (!activePost) {
    return (
      <div className="bg-[#FAFAFA] text-neutral-900 min-h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="text-2xl font-mono text-neutral-500">{labels.notFound}</h1>
        <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:text-blue-600 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>{labels.backToBlog}</span>
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      if (navigator.share) {
        navigator.share({
          title: activePost.title,
          text: activePost.excerpt,
          url: window.location.href,
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert(labels.copied);
      }
    }
  };

  return (
    <div className="bg-[#FAFAFA] text-neutral-900 min-h-screen font-sans selection:bg-primary selection:text-white relative overflow-hidden">
      {/* Background sutil com gradiente luminoso e elegante */}
      <div ref={heroRef} className="fixed top-0 left-0 h-screen w-full z-0 overflow-hidden bg-[#FAFAFA] pointer-events-none">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            ref={glowRef}
            className="absolute w-[800px] h-[800px] rounded-full pointer-events-none transition-opacity duration-700"
            style={{
              left: 0,
              top: 0,
              willChange: 'transform',
              background: 'radial-gradient(circle, rgba(29, 77, 255, 0.06) 0%, rgba(29, 77, 255, 0.02) 45%, rgba(250, 250, 250, 0) 70%)',
            }}
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none opacity-80" />
      </div>

      {/* Header do Artigo */}
      <div className="relative z-10 pt-32 pb-12">
        <div className="container mx-auto max-w-3xl px-6">
          <AnimatedSection>
            {/* Voltar para o Blog */}
            <div className="mb-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-neutral-600 hover:text-primary font-semibold text-xs uppercase tracking-widest font-mono transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-primary" />
                <span>{labels.backToBlog}</span>
              </Link>
            </div>

            {/* Metadados: Categoria, Data, Tempo de leitura */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase bg-primary/10 border border-primary/20 text-primary font-bold">
                {activePost.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                <span>{activePost.date}</span>
              </div>
              <span className="text-neutral-300">•</span>
              <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span>{activePost.readTime}</span>
              </div>
            </div>

            {/* Título Principal com contraste editorial impecável */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 mb-6 leading-[1.2]">
              {activePost.title}
            </h1>

            {/* Subtítulo / Resumo com destaque suave e elegante */}
            <p className="text-xl sm:text-2xl text-neutral-600 font-normal leading-relaxed mb-8 border-l-4 border-primary pl-5 text-balance">
              {activePost.excerpt}
            </p>

            {/* Linha do Autor e Compartilhamento */}
            <div className="flex items-center justify-between py-4 border-t border-b border-neutral-200 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center font-bold text-primary text-xs shadow-sm">
                  LS
                </div>
                <div>
                  <p className="text-neutral-900 font-bold text-sm">{activePost.author.name}</p>
                  <p className="text-neutral-500 text-xs">{activePost.author.role}</p>
                </div>
              </div>

              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-700 transition-all cursor-pointer font-mono text-xs shadow-sm hover:shadow"
              >
                <Share2 className="w-3.5 h-3.5 text-primary" />
                <span>{labels.share}</span>
              </button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Imagem de Capa */}
      <div className="relative z-10 container mx-auto max-w-3xl px-6 mb-16">
        <AnimatedSection options={{ delay: 0.15 }}>
          <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl border border-neutral-200/80 shadow-xl bg-neutral-100">
            <img
              src={activePost.image}
              alt={activePost.title}
              width={1200}
              height={675}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </AnimatedSection>
      </div>

      {/* Corpo do Artigo com Tipografia Nítida, Confortável e Fundo Claro */}
      <div className="relative z-10 container mx-auto max-w-3xl px-6 pb-24 text-neutral-800">
        <div className="space-y-12">
          {activePost.sections.map((section, idx) => (
            <AnimatedSection key={idx} options={{ delay: 0.1 * idx }}>
              {section.heading && (
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 mb-6 tracking-tight mt-10">
                  {section.heading}
                </h2>
              )}

              <div className="space-y-6 text-lg sm:text-[19px] text-neutral-700 leading-[1.9] font-normal">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {section.callout && (
                <div className="my-8 p-6 sm:p-7 rounded-2xl bg-blue-50/80 border-l-4 border-primary text-neutral-800 font-medium text-base sm:text-lg leading-relaxed shadow-sm">
                  {section.callout}
                </div>
              )}

              {section.list && (
                <div className="mt-8 space-y-3.5">
                  {section.list.map((item, lIdx) => (
                    <div key={lIdx} className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-neutral-200/80 text-base sm:text-lg text-neutral-800 leading-relaxed shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {section.table && (
                <div className="my-8 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse text-sm sm:text-base">
                    <thead>
                      <tr className="bg-neutral-900 text-white">
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-3.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-neutral-50 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-4 py-3.5 ${cIdx === 0 ? 'font-semibold text-neutral-900' : 'text-neutral-700'}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </AnimatedSection>
          ))}

          {activePost.references && activePost.references.length > 0 && (
            <AnimatedSection>
              <div className="mt-10 p-6 rounded-2xl bg-neutral-100/80 border border-neutral-200">
                <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">
                  Fontes e Documentação Oficial Consultada
                </h2>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {activePost.references.map((ref, rIdx) => (
                    <li key={rIdx}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1 font-medium"
                      >
                        <span>{ref.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          )}

          {/* Perguntas Frequentes (FAQ) com Design Limpo e Harmônico */}
          {activePost.faqs && activePost.faqs.length > 0 && (
            <AnimatedSection options={{ delay: 0.25 }} className="pt-8">
              <div className="p-8 rounded-3xl bg-white border border-neutral-200 shadow-md space-y-6">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-2xl font-bold text-neutral-900">{labels.faqTitle}</h3>
                </div>
                <div className="space-y-4">
                  {activePost.faqs.map((faq, fIdx) => (
                    <div key={fIdx} className="p-5 rounded-2xl bg-neutral-50/80 border border-neutral-200/60 space-y-2">
                      <h4 className="text-base sm:text-lg font-bold text-neutral-900">{faq.question}</h4>
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Conclusão */}
          {activePost.conclusion && (
            <AnimatedSection options={{ delay: 0.3 }}>
              <div className="pt-10 border-t border-neutral-200 mt-12">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">{labels.conclusionTitle}</h3>
                <p className="text-lg sm:text-[19px] text-neutral-700 leading-[1.9] font-normal">
                  {activePost.conclusion}
                </p>
              </div>
            </AnimatedSection>
          )}
        </div>

        {/* Box CTA de Conversão no Final do Post */}
        <AnimatedSection options={{ delay: 0.35 }} className="mt-20">
          <div className="rounded-3xl border border-primary/20 bg-gradient-to-b from-blue-50/70 to-white p-8 sm:p-12 text-center relative overflow-hidden shadow-lg">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 mb-3">
              {labels.ctaTitle}
            </h3>
            <p className="text-neutral-600 text-base sm:text-lg max-w-lg mx-auto mb-8 font-normal">
              {labels.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/calculadora"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-blue-600 text-white font-semibold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(29,77,255,0.3)] hover:scale-105"
              >
                Simular Escopo e Prazo
              </Link>
              <Link
                href="/contato"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-primary/30 bg-white hover:bg-blue-50 text-primary font-semibold text-xs uppercase tracking-widest transition-all hover:scale-105"
              >
                {labels.ctaBtn}
              </Link>
              <a
                href="https://wa.me/5561982630397?text=Ol%C3%A1!%20Li%20o%20artigo%20no%20blog%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-md hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>{labels.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </AnimatedSection>

        {/* Artigos Relacionados */}
        {relatedPosts.length > 0 && (
          <AnimatedSection options={{ delay: 0.4 }} className="mt-20 pt-16 border-t border-neutral-200">
            <h3 className="font-display text-xl font-bold text-neutral-900 mb-8 tracking-tight">
              {labels.relatedTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="group bg-white border border-neutral-200/90 hover:border-primary/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-primary uppercase tracking-widest mb-2 font-bold">{rPost.category}</div>
                    <h4 className="text-lg font-bold text-neutral-900 group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {rPost.title}
                    </h4>
                    <p className="text-neutral-600 text-sm line-clamp-2 font-normal">
                      {rPost.excerpt}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold mt-4">
                    <span>{labels.readArticle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}

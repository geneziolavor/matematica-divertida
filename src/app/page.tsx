'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaCalculator, FaTrophy, FaUsers, FaBookOpen, FaRocket, FaStar, FaCrown, FaFire } from 'react-icons/fa';

export default function Home() {
  const [status, setStatus] = useState({ 
    loading: true, 
    connected: false, 
    error: null as string | null 
  });

  useEffect(() => {
    async function checkConnection() {
      try {
        const response = await fetch('/api/test');
        const data = await response.json();
        
        setStatus({
          loading: false,
          connected: data.connected,
          error: data.error || null
        });
      } catch (error) {
        setStatus({
          loading: false,
          connected: false,
          error: error instanceof Error ? error.message : 'Erro desconhecido'
        });
      }
    }
    
    checkConnection();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 animated-bg opacity-20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/20 text-[var(--primary-light)] text-sm font-semibold mb-4">
              <FaFire className="text-[var(--accent)]" />
              Aprenda matemática de forma divertida
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[var(--text)] via-[var(--primary-light)] to-[var(--purple)] bg-clip-text text-transparent">
            Matemática Divertida
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-[var(--text-muted)]">
            Transforme o aprendizado em uma aventura emocionante! Complete desafios, ganhe badges e suba no ranking.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link href="/registro" className="btn-primary text-lg px-8 py-4">
              <FaRocket className="inline-block mr-2" />
              Começar Agora
            </Link>
            <Link href="/desafios" className="btn-secondary text-lg px-8 py-4">
              <FaStar className="inline-block mr-2" />
              Ver Desafios
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="glass rounded-2xl px-8 py-4">
              <div className="text-4xl font-bold text-[var(--primary)]">500+</div>
              <div className="text-[var(--text-muted)]">Alunos Ativos</div>
            </div>
            <div className="glass rounded-2xl px-8 py-4">
              <div className="text-4xl font-bold text-[var(--secondary)]">100+</div>
              <div className="text-[var(--text-muted)]">Desafios</div>
            </div>
            <div className="glass rounded-2xl px-8 py-4">
              <div className="text-4xl font-bold text-[var(--accent)]">50+</div>
              <div className="text-[var(--text-muted)]">Escolas</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-[var(--text-muted)] flex justify-center pt-2">
            <div className="w-1 h-3 bg-[var(--primary)] rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[var(--background-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              Descubra um novo jeito de aprender matemática com gamificação e competição amigável
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card group fade-in stagger-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <FaUsers size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Cadastre-se</h3>
              <p className="text-[var(--text-muted)]">
                Crie sua conta gratuitamente como aluno ou professor e comece sua jornada matemática.
              </p>
            </div>
            <div className="card group fade-in stagger-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--secondary)] to-[var(--primary)] rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <FaBookOpen size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Desafios</h3>
              <p className="text-[var(--text-muted)]">
                Resolva desafios interativos para diferentes níveis e ganhe XP e pontos.
              </p>
            </div>
            <div className="card group fade-in stagger-3">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--accent)] to-[var(--error)] rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <FaTrophy size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Ranking</h3>
              <p className="text-[var(--text-muted)]">
                Compare seu desempenho com outros estudantes e demonstre suas habilidades.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sistema de Gamificação</h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              Cada desafio completado te приближает ao próximo nível
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icone: '🌱', nome: 'Iniciante', cor: 'green' },
              { icone: '📚', nome: 'Aprendiz', cor: 'blue' },
              { icone: '🔍', nome: 'Explorador', cor: 'purple' },
              { icone: '👑', nome: 'Mestre', cor: 'yellow' },
            ].map((level, index) => (
              <div key={index} className="card text-center scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl mb-4">{level.icone}</div>
                <h3 className="text-lg font-bold">{level.nome}</h3>
                <p className="text-sm text-[var(--text-muted)]">Nível {index + 1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[var(--background-light)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="card glow-primary p-12">
            <div className="text-6xl mb-6">🚀</div>
            <h2 className="text-3xl font-bold mb-4">Pronto para começar?</h2>
            <p className="text-lg text-[var(--text-muted)] mb-8">
              Junte-se a milhares de estudantes que estão aprendendo matemática de forma divertida!
            </p>
            <Link href="/registro" className="btn-primary text-lg px-10 py-4 inline-block">
              <FaCrown className="inline-block mr-2" />
              Criar Conta Grátis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

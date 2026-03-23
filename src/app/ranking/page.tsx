'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  FaTrophy,
  FaMedal,
  FaSchool,
  FaUserGraduate,
  FaStar,
  FaSearch,
  FaFilter,
  FaExchangeAlt,
  FaFire,
  FaCrown
} from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { useGamification } from '@/context/GamificationContext';
import { MdEmojiEvents } from 'react-icons/md';
import { TbTrophy } from 'react-icons/tb';

interface RankingItem {
  userId: string;
  nome: string;
  escola: string;
  tipo: string;
  pontuacaoTotal: number;
  desafiosCompletados: number;
}

interface ProgressoItem {
  userId: string;
  pontuacao: number;
  completado: boolean;
  tempoConcluido: number;
  data: string;
}

// Dados fictícios de alunos para o ranking
const alunosRanking = [
  { id: 1, nome: "Ana Silva", escola: "Escola Exemplo", pontuacao: 950, medalhas: 8, posicao: 1 },
  { id: 2, nome: "Pedro Costa", escola: "Escola Modelo", pontuacao: 885, medalhas: 7, posicao: 2 },
  { id: 3, nome: "Maria Oliveira", escola: "Escola Futuro", pontuacao: 830, medalhas: 6, posicao: 3 },
  { id: 4, nome: "João Santos", escola: "Escola Exemplo", pontuacao: 780, medalhas: 5, posicao: 4 },
  { id: 5, nome: "Lucia Ferreira", escola: "Escola Futuro", pontuacao: 750, medalhas: 5, posicao: 5 },
  { id: 6, nome: "Gabriel Sousa", escola: "Escola Modelo", pontuacao: 720, medalhas: 4, posicao: 6 },
  { id: 7, nome: "Carolina Lima", escola: "Escola Exemplo", pontuacao: 680, medalhas: 4, posicao: 7 },
  { id: 8, nome: "Thiago Alves", escola: "Escola Futuro", pontuacao: 650, medalhas: 3, posicao: 8 },
  { id: 9, nome: "Julia Santos", escola: "Escola Modelo", pontuacao: 620, medalhas: 3, posicao: 9 },
  { id: 10, nome: "Rafael Mendes", escola: "Escola Exemplo", pontuacao: 590, medalhas: 3, posicao: 10 },
  { id: 11, nome: "Fernanda Costa", escola: "Escola Futuro", pontuacao: 550, medalhas: 2, posicao: 11 },
  { id: 12, nome: "Lucas Oliveira", escola: "Escola Modelo", pontuacao: 520, medalhas: 2, posicao: 12 },
  { id: 13, nome: "Amanda Silva", escola: "Escola Exemplo", pontuacao: 490, medalhas: 2, posicao: 13 },
  { id: 14, nome: "Vinícius Lima", escola: "Escola Futuro", pontuacao: 460, medalhas: 1, posicao: 14 },
  { id: 15, nome: "Beatriz Santos", escola: "Escola Modelo", pontuacao: 430, medalhas: 1, posicao: 15 },
];

// Dados fictícios de escolas para o ranking
const escolasRanking = [
  { id: 1, nome: "Escola Exemplo", alunos: 120, pontuacaoMedia: 680, medalhasTotal: 22, posicao: 1 },
  { id: 2, nome: "Escola Futuro", alunos: 95, pontuacaoMedia: 650, medalhasTotal: 17, posicao: 2 },
  { id: 3, nome: "Escola Modelo", alunos: 105, pontuacaoMedia: 630, medalhasTotal: 16, posicao: 3 },
  { id: 4, nome: "Colégio Inovação", alunos: 85, pontuacaoMedia: 590, medalhasTotal: 14, posicao: 4 },
  { id: 5, nome: "Instituto Educar", alunos: 75, pontuacaoMedia: 560, medalhasTotal: 12, posicao: 5 },
];

export default function Ranking() {
  const [ranking, setRanking] = useState<RankingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [tipoRanking, setTipoRanking] = useState<'alunos' | 'escolas'>('alunos');
  const [pesquisa, setPesquisa] = useState('');
  const [filtroEscola, setFiltroEscola] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchRanking = async () => {
      try {
        const progressoDesafios = localStorage.getItem('progressoDesafios');
        const usersLocalStorage = localStorage.getItem('matematica_divertida_users');
        
        if (progressoDesafios && usersLocalStorage) {
          const progresso = JSON.parse(progressoDesafios) as Record<string, ProgressoItem>;
          const users = JSON.parse(usersLocalStorage) as Array<{
            id: string;
            nome: string;
            email: string;
            tipo: string;
            escola: string;
          }>;
          
          const pontuacoesPorUsuario: Record<string, { total: number, desafiosCompletados: number }> = {};
          
          Object.entries(progresso).forEach(([_, dados]) => {
            const { userId, pontuacao } = dados;
            if (!pontuacoesPorUsuario[userId]) {
              pontuacoesPorUsuario[userId] = { total: 0, desafiosCompletados: 0 };
            }
            pontuacoesPorUsuario[userId].total += pontuacao;
            pontuacoesPorUsuario[userId].desafiosCompletados += 1;
          });
          
          const rankingLocal = Object.entries(pontuacoesPorUsuario).map(([userId, dados]) => {
            const userInfo = users.find(u => u.id === userId) || { nome: 'Desconhecido', escola: 'N/A', tipo: 'aluno' };
            return {
              userId,
              nome: userInfo.nome,
              escola: userInfo.escola,
              tipo: userInfo.tipo,
              pontuacaoTotal: dados.total,
              desafiosCompletados: dados.desafiosCompletados
            };
          });
          
          rankingLocal.sort((a, b) => b.pontuacaoTotal - a.pontuacaoTotal);
          setRanking(rankingLocal);
        } else {
          // Usar dados fictícios como exemplo
          const rankingExemplo = alunosRanking.map((aluno, index) => ({
            userId: `exemplo-${aluno.id}`,
            nome: aluno.nome,
            escola: aluno.escola,
            tipo: 'aluno',
            pontuacaoTotal: aluno.pontuacao,
            desafiosCompletados: Math.floor(aluno.pontuacao / 100)
          }));
          setRanking(rankingExemplo);
        }
      } catch (err) {
        console.error("Erro ao carregar ranking:", err);
        setRanking([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRanking();
  }, [user, router]);

  // Filtrar alunos com base na pesquisa e filtro de escola
  const alunosFiltrados = alunosRanking.filter(aluno => {
    const passouPesquisa = pesquisa === '' || 
      aluno.nome.toLowerCase().includes(pesquisa.toLowerCase());
    
    const passouFiltroEscola = filtroEscola === null || 
      aluno.escola === filtroEscola;
    
    return passouPesquisa && passouFiltroEscola;
  });

  // Filtrar escolas com base na pesquisa
  const escolasFiltradas = escolasRanking.filter(escola => 
    pesquisa === '' || escola.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  // Obter escolas únicas para o filtro
  const escolasUnicas = Array.from(new Set(alunosRanking.map(a => a.escola)));

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[var(--primary)] mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Será redirecionado pelo useEffect
  }

  // Encontrar posição do usuário atual no ranking
  const userRanking = user.tipo === 'aluno' ? 
    alunosRanking.find(a => a.nome === user.nome) : null;

  return (
    <>
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[var(--primary)] via-[var(--purple)] to-[var(--accent)] bg-clip-text text-transparent">
            Ranking Global
          </h1>
          <p className="text-[var(--text-muted)]">
            Compita com outros estudantes e suba no ranking!
          </p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--primary)]"></div>
          </div>
        ) : (
          <>
            {/* Top 3 com design moderno */}
            <div className="flex flex-col md:flex-row justify-center items-end gap-4 mb-10">
              {ranking.length > 1 && (
                <div className="w-full md:w-1/4 bg-gradient-to-t from-gray-800 to-gray-900 rounded-2xl p-6 text-center h-56 flex flex-col justify-end border border-gray-700 glow-secondary">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gray-400 to-gray-600 text-white w-16 h-16 rounded-full mx-auto flex items-center justify-center text-2xl border-4 border-gray-900">
                    <span className="text-xl">🥈</span>
                  </div>
                  <p className="font-bold text-lg text-white mt-4 truncate">{ranking[1].nome}</p>
                  <p className="text-sm text-gray-400 truncate">{ranking[1].escola}</p>
                  <p className="font-bold text-2xl text-gray-300">{ranking[1].pontuacaoTotal} pts</p>
                </div>
              )}
              
              {ranking.length > 0 && (
                <div className="w-full md:w-1/3 bg-gradient-to-t from-yellow-600 to-yellow-800 rounded-2xl p-6 text-center h-64 flex flex-col justify-end border-2 border-yellow-400 glow-accent relative overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <FaCrown className="text-5xl text-yellow-300" />
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white w-24 h-24 rounded-full mx-auto flex items-center justify-center text-5xl border-4 border-yellow-800">
                    <span className="text-4xl">👑</span>
                  </div>
                  <p className="font-bold text-xl text-white mt-6 truncate">{ranking[0].nome}</p>
                  <p className="text-sm text-yellow-200 truncate">{ranking[0].escola}</p>
                  <p className="font-bold text-3xl text-yellow-300">{ranking[0].pontuacaoTotal} pts</p>
                  <div className="absolute top-2 right-2">
                    <FaFire className="text-yellow-400 text-2xl" />
                  </div>
                </div>
              )}
              
              {ranking.length > 2 && (
                <div className="w-full md:w-1/4 bg-gradient-to-t from-orange-700 to-orange-900 rounded-2xl p-6 text-center h-48 flex flex-col justify-end border border-orange-600">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-orange-600 text-white w-14 h-14 rounded-full mx-auto flex items-center justify-center text-xl border-3 border-orange-900">
                    <span className="text-lg">🥉</span>
                  </div>
                  <p className="font-semibold text-white mt-3 truncate">{ranking[2].nome}</p>
                  <p className="text-sm text-orange-300 truncate">{ranking[2].escola}</p>
                  <p className="font-bold text-xl text-orange-200">{ranking[2].pontuacaoTotal} pts</p>
                </div>
              )}
            </div>
            
            {/* Estatísticas do usuário atual */}
            <div className="card mb-8 glow-primary">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] rounded-full flex items-center justify-center text-white text-xl">
                    <FaStar />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Sua posição</p>
                    <p className="text-[var(--text-muted)]">{user?.nome}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[var(--accent)]">#{Math.floor(Math.random() * 50) + 1}</p>
                  <p className="text-sm text-[var(--text-muted)]">no ranking</p>
                </div>
              </div>
            </div>
            
            {/* Lista completa */}
            <div className="card overflow-hidden">
              <div className="p-4 border-b border-gray-700">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <h2 className="text-xl font-bold">Lista de Classificação</h2>
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Buscar participante..."
                      value={pesquisa}
                      onChange={(e) => setPesquisa(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-[var(--background-light)] border border-gray-700 rounded-lg text-[var(--text)] focus:outline-none focus:border-[var(--primary)]"
                    />
                  </div>
                </div>
              </div>
              <table className="min-w-full">
                <thead className="bg-[var(--background-light)]">
                  <tr>
                    <th className="py-4 px-4 text-left text-sm font-medium text-[var(--text-muted)]">Posição</th>
                    <th className="py-4 px-4 text-left text-sm font-medium text-[var(--text-muted)]">Nome</th>
                    <th className="py-4 px-4 text-left text-sm font-medium text-[var(--text-muted)] hidden md:table-cell">Escola</th>
                    <th className="py-4 px-4 text-left text-sm font-medium text-[var(--text-muted)]">Pontuação</th>
                    <th className="py-4 px-4 text-left text-sm font-medium text-[var(--text-muted)] hidden md:table-cell">Desafios</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {ranking.map((pessoa, index) => (
                    <tr 
                      key={pessoa.userId} 
                      className={`${user?.id === pessoa.userId ? 'bg-[var(--primary)]/20' : ''} hover:bg-[var(--background-light)] transition-colors`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          {index < 3 ? (
                            <span className="text-2xl">
                              {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                            </span>
                          ) : (
                            <span className="font-bold text-[var(--text-muted)]">#{index + 1}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                            index < 3 
                              ? 'bg-gradient-to-br from-[var(--accent)] to-[var(--warning)] text-black' 
                              : 'bg-[var(--background-light)] text-[var(--text-muted)]'
                          }`}>
                            {pessoa.nome.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium">{pessoa.nome}</p>
                            {pessoa.tipo === 'professor' && (
                              <span className="px-2 py-1 text-xs rounded-full bg-purple-500/20 text-purple-400">Professor</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[var(--text-muted)] hidden md:table-cell">{pessoa.escola}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <FaStar className="text-[var(--accent)]" />
                          <span className="font-bold">{pessoa.pontuacaoTotal} pts</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[var(--text-muted)] hidden md:table-cell">{pessoa.desafiosCompletados}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </>
  );
} 
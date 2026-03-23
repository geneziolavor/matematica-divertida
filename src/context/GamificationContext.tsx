'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Badge {
  id: string;
  nome: string;
  descricao: string;
  icone: string;
  tipo: 'conquista' | 'desafio' | 'streak' | 'especial';
  dataObtencao?: string;
}

export interface UserStats {
  xp: number;
  nivel: number;
  pontos: number;
  desafiosCompletados: number;
  sequenciaDias: number;
  badges: Badge[];
  rank: number;
}

export interface LevelInfo {
  nivel: number;
  nome: string;
  xpMinimo: number;
  xpMaximo: number;
  icone: string;
  cor: string;
}

const LEVELS: LevelInfo[] = [
  { nivel: 1, nome: 'Iniciante', xpMinimo: 0, xpMaximo: 500, icone: '🌱', cor: 'green' },
  { nivel: 2, nome: 'Aprendiz', xpMinimo: 501, xpMaximo: 1200, icone: '📚', cor: 'blue' },
  { nivel: 3, nome: 'Explorador', xpMinimo: 1201, xpMaximo: 2100, icone: '🔍', cor: 'purple' },
  { nivel: 4, nome: 'Desbravador', xpMinimo: 2101, xpMaximo: 3200, icone: '⚔️', cor: 'orange' },
  { nivel: 5, nome: 'Mestre', xpMinimo: 3201, xpMaximo: 4500, icone: '👑', cor: 'yellow' },
  { nivel: 6, nome: 'Lendário', xpMinimo: 4501, xpMaximo: 6000, icone: '🌟', cor: 'pink' },
  { nivel: 7, nome: 'Fenomenal', xpMinimo: 6001, xpMaximo: 8000, icone: '🚀', cor: 'red' },
  { nivel: 8, nome: 'Matemático', xpMinimo: 8001, xpMaximo: 999999, icone: '🏆', cor: 'gold' },
];

const AVAILABLE_BADGES: Badge[] = [
  { id: 'primeiro_desafio', nome: 'Primeiro Passo', descricao: 'Complete seu primeiro desafio', icone: '🎯', tipo: 'conquista' },
  { id: 'cinco_desafios', nome: 'Dedicação', descricao: 'Complete 5 desafios', icone: '⭐', tipo: 'conquista' },
  { id: 'dez_desafios', nome: 'Veterano', descricao: 'Complete 10 desafios', icone: '🏅', tipo: 'conquista' },
  { id: 'perfeito', nome: 'Mente Perfeita', descricao: 'Acertar 100% em um desafio', icone: '💯', tipo: 'desafio' },
  { id: 'streak_3', nome: 'Consistência', descricao: '3 dias de sequência', icone: '🔥', tipo: 'streak' },
  { id: 'streak_7', nome: 'Imparável', descricao: '7 dias de sequência', icone: '⚡', tipo: 'streak' },
  { id: 'streak_30', nome: 'Lendário', descricao: '30 dias de sequência', icone: '👑', tipo: 'streak' },
  { id: 'veloz', nome: 'Relâmpago', descricao: 'Complete um desafio em menos de 5 min', icone: '⚡', tipo: 'especial' },
  { id: 'matematico', nome: 'Gênio', descricao: '1000 pontos', icone: '🧠', tipo: 'conquista' },
  { id: 'nivel_5', nome: 'Mestre', descricao: 'Atinga nível 5', icone: '🎖️', tipo: 'conquista' },
];

interface GamificationContextType {
  stats: UserStats;
  levelInfo: LevelInfo;
  progressToProximoNivel: number;
  adicionarXP: (quantidade: number) => void;
  adicionarPontos: (quantidade: number) => void;
  completarDesafio: () => void;
  verificarBadges: () => Badge[];
  getBadgeProgress: (badgeId: string) => number;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export function GamificationProvider({ children }: { children: ReactNode }) {
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    nivel: 1,
    pontos: 0,
    desafiosCompletados: 0,
    sequenciaDias: 0,
    badges: [],
    rank: 0,
  });

  useEffect(() => {
    const savedStats = localStorage.getItem('gamification_stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('gamification_stats', JSON.stringify(stats));
  }, [stats]);

  const levelInfo = LEVELS.find(l => l.nivel === stats.nivel) || LEVELS[0];

  const progressToProximoNivel = stats.nivel < 8
    ? ((stats.xp - levelInfo.xpMinimo) / (levelInfo.xpMaximo - levelInfo.xpMinimo)) * 100
    : 100;

  const adicionarXP = (quantidade: number) => {
    setStats(prev => {
      let novoXP = prev.xp + quantidade;
      let novoNivel = prev.nivel;

      while (novoNivel < 8) {
        const level = LEVELS.find(l => l.nivel === novoNivel);
        if (level && novoXP >= level.xpMaximo) {
          novoNivel++;
        } else {
          break;
        }
      }

      return { ...prev, xp: novoXP, nivel: novoNivel };
    });
  };

  const adicionarPontos = (quantidade: number) => {
    setStats(prev => ({ ...prev, pontos: prev.pontos + quantidade }));
    adicionarXP(quantidade);
  };

  const completarDesafio = () => {
    setStats(prev => ({
      ...prev,
      desafiosCompletados: prev.desafiosCompletados + 1,
      sequenciaDias: prev.sequenciaDias + 1,
    }));
  };

  const verificarBadges = (): Badge[] => {
    const novosBadges: Badge[] = [];

    AVAILABLE_BADGES.forEach(badge => {
      if (stats.badges.some(b => b.id === badge.id)) return;

      let earned = false;

      switch (badge.id) {
        case 'primeiro_desafio':
          earned = stats.desafiosCompletados >= 1;
          break;
        case 'cinco_desafios':
          earned = stats.desafiosCompletados >= 5;
          break;
        case 'dez_desafios':
          earned = stats.desafiosCompletados >= 10;
          break;
        case 'matematico':
          earned = stats.pontos >= 1000;
          break;
        case 'nivel_5':
          earned = stats.nivel >= 5;
          break;
        case 'streak_3':
          earned = stats.sequenciaDias >= 3;
          break;
        case 'streak_7':
          earned = stats.sequenciaDias >= 7;
          break;
        case 'streak_30':
          earned = stats.sequenciaDias >= 30;
          break;
      }

      if (earned) {
        novosBadges.push({ ...badge, dataObtencao: new Date().toISOString() });
      }
    });

    if (novosBadges.length > 0) {
      setStats(prev => ({
        ...prev,
        badges: [...prev.badges, ...novosBadges],
      }));
    }

    return novosBadges;
  };

  const getBadgeProgress = (badgeId: string): number => {
    const badge = AVAILABLE_BADGES.find(b => b.id === badgeId);
    if (!badge) return 0;

    switch (badgeId) {
      case 'primeiro_desafio':
        return Math.min((stats.desafiosCompletados / 1) * 100, 100);
      case 'cinco_desafios':
        return Math.min((stats.desafiosCompletados / 5) * 100, 100);
      case 'dez_desafios':
        return Math.min((stats.desafiosCompletados / 10) * 100, 100);
      case 'matematico':
        return Math.min((stats.pontos / 1000) * 100, 100);
      case 'nivel_5':
        return Math.min((stats.nivel / 5) * 100, 100);
      case 'streak_3':
        return Math.min((stats.sequenciaDias / 3) * 100, 100);
      case 'streak_7':
        return Math.min((stats.sequenciaDias / 7) * 100, 100);
      case 'streak_30':
        return Math.min((stats.sequenciaDias / 30) * 100, 100);
      default:
        return 0;
    }
  };

  return (
    <GamificationContext.Provider
      value={{
        stats,
        levelInfo,
        progressToProximoNivel,
        adicionarXP,
        adicionarPontos,
        completarDesafio,
        verificarBadges,
        getBadgeProgress,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within GamificationProvider');
  }
  return context;
}
'use client';

import React from 'react';
import { useGamification, LevelInfo } from '@/context/GamificationContext';
import { FaTrophy, FaStar, FaFire, FaMedal } from 'react-icons/fa';

interface GamificationHUDProps {
  compact?: boolean;
}

export function GamificationHUD({ compact = false }: GamificationHUDProps) {
  const { stats, levelInfo, progressToProximoNivel } = useGamification();

  if (compact) {
    return (
      <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
        <div className={`level-badge level-${stats.nivel}`}>
          {levelInfo.icone}
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-[var(--text-muted)]">Nível {stats.nivel}</span>
          <div className="w-24 h-2 bg-[var(--background-light)] rounded-full overflow-hidden">
            <div 
              className="xp-bar" 
              style={{ width: `${progressToProximoNivel}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1 text-[var(--accent)]">
          <FaStar className="text-sm" />
          <span className="text-sm font-bold">{stats.pontos}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`level-badge level-${stats.nivel} text-lg`}>
            {levelInfo.icone}
          </div>
          <div>
            <h3 className="font-bold text-lg">{levelInfo.nome}</h3>
            <p className="text-sm text-[var(--text-muted)]">Nível {stats.nivel}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-[var(--accent)]">{stats.pontos}</p>
          <p className="text-xs text-[var(--text-muted)]">pontos</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-[var(--text-muted)]">Progresso para próximo nível</span>
          <span className="font-semibold">{Math.round(progressToProximoNivel)}%</span>
        </div>
        <div className="w-full h-3 bg-[var(--background-light)] rounded-full overflow-hidden">
          <div 
            className="xp-bar" 
            style={{ width: `${progressToProximoNivel}%` }}
          />
        </div>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          {stats.xp} / {levelInfo.xpMaximo} XP
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-[var(--background-light)] rounded-lg">
          <FaTrophy className="text-[var(--primary)] mx-auto mb-1" />
          <p className="text-lg font-bold">{stats.desafiosCompletados}</p>
          <p className="text-xs text-[var(--text-muted)]">Desafios</p>
        </div>
        <div className="text-center p-3 bg-[var(--background-light)] rounded-lg">
          <FaFire className="text-[var(--accent)] mx-auto mb-1" />
          <p className="text-lg font-bold">{stats.sequenciaDias}</p>
          <p className="text-xs text-[var(--text-muted)]">Dias</p>
        </div>
        <div className="text-center p-3 bg-[var(--background-light)] rounded-lg">
          <FaMedal className="text-[var(--purple)] mx-auto mb-1" />
          <p className="text-lg font-bold">{stats.badges.length}</p>
          <p className="text-xs text-[var(--text-muted)]">Badges</p>
        </div>
      </div>
    </div>
  );
}

interface BadgeDisplayProps {
  badgeId: string;
  nome: string;
  descricao: string;
  icone: string;
  earned?: boolean;
  progress?: number;
}

export function BadgeDisplay({ badgeId, nome, descricao, icone, earned = false, progress = 0 }: BadgeDisplayProps) {
  return (
    <div className={`relative ${earned ? '' : 'opacity-50'}`}>
      <div className={`
        w-16 h-16 rounded-full flex items-center justify-center text-2xl
        ${earned 
          ? 'bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] glow-primary' 
          : 'bg-[var(--background-light)]'
        }
      `}>
        {icone}
      </div>
      {!earned && progress > 0 && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-full">
          <div className="w-full h-1 bg-[var(--background-light)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[var(--primary)] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface LevelProgressProps {
  currentLevel: number;
  xp: number;
}

export function LevelProgress({ currentLevel, xp }: LevelProgressProps) {
  const levels = [
    { nivel: 1, nome: 'Iniciante', xpMinimo: 0, xpMaximo: 500, icone: '🌱' },
    { nivel: 2, nome: 'Aprendiz', xpMinimo: 501, xpMaximo: 1200, icone: '📚' },
    { nivel: 3, nome: 'Explorador', xpMinimo: 1201, xpMaximo: 2100, icone: '🔍' },
    { nivel: 4, nome: 'Desbravador', xpMinimo: 2101, xpMaximo: 3200, icone: '⚔️' },
    { nivel: 5, nome: 'Mestre', xpMinimo: 3201, xpMaximo: 4500, icone: '👑' },
    { nivel: 6, nome: 'Lendário', xpMinimo: 4501, xpMaximo: 6000, icone: '🌟' },
    { nivel: 7, nome: 'Fenomenal', xpMinimo: 6001, xpMaximo: 8000, icone: '🚀' },
    { nivel: 8, nome: 'Matemático', xpMinimo: 8001, xpMaximo: 999999, icone: '🏆' },
  ];

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-2">
        {levels.map((level) => (
          <div 
            key={level.nivel}
            className={`
              flex flex-col items-center
              ${level.nivel <= currentLevel ? 'text-[var(--primary)]' : 'text-[var(--text-muted)]'}
            `}
          >
            <span className={`text-2xl ${level.nivel === currentLevel ? 'pulse' : ''}`}>
              {level.icone}
            </span>
            <span className="text-xs mt-1">{level.nivel}</span>
          </div>
        ))}
      </div>
      <div className="h-2 bg-[var(--background-light)] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--purple)] to-[var(--accent)]"
          style={{ width: `${(currentLevel / 8) * 100}%` }}
        />
      </div>
    </div>
  );
}

interface NotificationProps {
  message: string;
  type: 'success' | 'info' | 'warning';
  onClose: () => void;
}

export function GamificationNotification({ message, type, onClose }: NotificationProps) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: 'bg-[var(--success)]',
    info: 'bg-[var(--primary)]',
    warning: 'bg-[var(--warning)]',
  };

  return (
    <div className={`fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in z-50`}>
      {message}
    </div>
  );
}
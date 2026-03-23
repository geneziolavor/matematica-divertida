'use client';

import Link from 'next/link';
import { useState } from 'react';
import { 
  FaCalculator, 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaSignInAlt, 
  FaUserGraduate,
  FaSignOutAlt,
  FaChalkboardTeacher,
  FaTrophy,
  FaStar
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <nav className="bg-[var(--background-light)] border-b border-gray-800 text-white backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center group">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] rounded-xl flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <FaCalculator className="text-white" />
              </div>
              <motion.span 
                className="text-xl font-bold bg-gradient-to-r from-[var(--primary-light)] to-[var(--purple)] bg-clip-text text-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Math Quest
              </motion.span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-2">
              <Link href="/" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary)]/20 transition-colors">
                Início
              </Link>
              <Link href="/desafios" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary)]/20 transition-colors flex items-center gap-2">
                <FaStar className="text-xs" />
                Desafios
              </Link>
              <Link href="/ranking" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary)]/20 transition-colors flex items-center gap-2">
                <FaTrophy className="text-xs text-[var(--accent)]" />
                Ranking
              </Link>
              <Link href="/sobre" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary)]/20 transition-colors">
                Sobre
              </Link>
              
              {user ? (
                <div className="relative ml-4">
                  <button 
                    onClick={() => setProfileOpen(!profileOpen)} 
                    className="ml-4 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--purple)] text-white font-bold hover:opacity-90 transition-all"
                  >
                    {user.tipo === 'professor' ? (
                      <FaChalkboardTeacher className="text-sm" />
                    ) : (
                      <FaUserGraduate className="text-sm" />
                    )}
                    {user.nome.split(' ')[0]}
                  </button>
                  
                  {profileOpen && (
                    <motion.div 
                      className="absolute right-0 mt-2 w-56 bg-[var(--background-card)] rounded-xl shadow-xl border border-gray-700 z-10 overflow-hidden"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="py-3 px-4 border-b border-gray-700">
                        <p className="font-bold text-white">{user.nome}</p>
                        <p className="text-xs text-[var(--text-muted)] mt-1">
                          {user.tipo === 'professor' ? 'Professor(a)' : 'Aluno(a)'} • {user.escola}
                        </p>
                      </div>
                      <div className="py-2">
                        <Link 
                          href="/dashboard" 
                          className="block px-4 py-2 text-sm text-gray-300 hover:bg-[var(--primary)]/20 transition-colors"
                        >
                          Dashboard
                        </Link>
                        <Link 
                          href="/perfil" 
                          className="block px-4 py-2 text-sm text-gray-300 hover:bg-[var(--primary)]/20 transition-colors"
                        >
                          Meu Perfil
                        </Link>
                        {user.tipo === 'professor' && (
                          <Link 
                            href="/professor/gerenciar" 
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-[var(--primary)]/20 transition-colors"
                          >
                            Gerenciar Alunos
                          </Link>
                        )}
                      </div>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 border-t border-gray-700 transition-colors"
                      >
                        <FaSignOutAlt className="inline mr-2" /> Sair
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="ml-4 flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--purple)] text-white font-bold hover:opacity-90 transition-all">
                  <FaSignInAlt className="mr-2" /> Entrar
                </Link>
              )}
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg hover:bg-[var(--primary)]/20 transition-colors"
            >
              {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <motion.div 
          className="md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link href="/" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
              Início
            </Link>
            <Link href="/desafios" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
              Desafios
            </Link>
            <Link href="/ranking" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
              Ranking
            </Link>
            <Link href="/sobre" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
              Sobre
            </Link>
            
            {user ? (
              <>
                <div className="px-4 py-3 text-base font-medium border-t border-gray-700 mt-2 pt-4">
                  <div className="flex items-center gap-2">
                    {user.tipo === 'professor' ? (
                      <FaChalkboardTeacher className="text-[var(--primary)]" />
                    ) : (
                      <FaUserGraduate className="text-[var(--primary)]" />
                    )}
                    <span className="font-bold">{user.nome}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {user.tipo === 'professor' ? 'Professor(a)' : 'Aluno(a)'} • {user.escola}
                  </p>
                </div>
                
                <Link href="/dashboard" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
                  Dashboard
                </Link>
                <Link href="/perfil" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
                  Meu Perfil
                </Link>
                {user.tipo === 'professor' && (
                  <Link href="/professor/gerenciar" className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
                    Gerenciar Alunos
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="w-full text-left mt-2 block px-4 py-3 rounded-lg text-base font-medium hover:bg-red-500/20 transition-colors text-red-400"
                >
                  <FaSignOutAlt className="inline mr-2" /> Sair
                </button>
              </>
            ) : (
              <Link href="/login" className="flex items-center px-4 py-3 rounded-lg text-base font-medium hover:bg-[var(--primary)]/20 transition-colors">
                <FaSignInAlt className="mr-2" /> Entrar
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
} 
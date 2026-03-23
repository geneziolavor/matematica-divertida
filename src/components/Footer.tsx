'use client';

import Link from 'next/link';
import { FaCalculator, FaEnvelope, FaInstagram, FaWhatsapp, FaStar } from 'react-icons/fa';

const WHATSAPP = 'https://wa.me/88988411890';
const INSTAGRAM = 'https://instagram.com/cluberoboticacriativaita';
const EMAIL = 'contato@itaprojetotablet.com';

export default function Footer() {
  return (
    <footer className="bg-[var(--background-light)] border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] rounded-xl flex items-center justify-center mr-3">
                <FaCalculator className="text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-[var(--primary-light)] to-[var(--purple)] bg-clip-text text-transparent">
                Math Quest
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)]">
              Uma plataforma divertida para aprender matemática através de desafios e competição saudável.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <FaStar className="text-[var(--accent)]" />
              <span className="text-sm text-[var(--text-muted)]">Aprenda,ganhe pontos,suba de nível!</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/desafios" className="text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                  Desafios
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                  Ranking
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                  Sobre
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contato</h3>
            <div className="flex space-x-4 mb-4">
              <a 
                href={WHATSAPP}
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--secondary)] hover:bg-[var(--secondary)]/20 transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a 
                href={INSTAGRAM}
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--pink)] hover:bg-[var(--pink)]/20 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href={`mailto:${EMAIL}`}
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/20 transition-colors"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
            <p className="text-sm text-[var(--text-muted)]">
              Estamos sempre disponíveis para ajudar!
            </p>
            <p className="text-sm mt-2">
              <a 
                href={`mailto:${EMAIL}`}
                className="text-[var(--accent)] hover:underline"
              >
                {EMAIL}
              </a>
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} Math Quest. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
} 
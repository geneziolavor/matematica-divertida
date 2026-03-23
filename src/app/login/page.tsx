'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaEnvelope, FaLock, FaRocket } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  senha: z.string().min(1, 'Senha é obrigatória'),
  lembrar: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
  const [loginError, setLoginError] = useState('');
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { lembrar: false }
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoginError('');
    try {
      await login(data.email, data.senha);
      router.push('/dashboard');
    } catch (error) {
      setLoginError('Email ou senha incorretos. Por favor, tente novamente.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="card glow-primary p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary)] to-[var(--purple)] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaRocket className="text-white text-2xl" />
            </div>
            <h1 className="text-3xl font-bold text-white">Bem-vindo de volta!</h1>
            <p className="text-[var(--text-muted)] mt-2">Entre na sua conta para continuar</p>
          </div>
          
          {loginError && (
            <div className="mb-6 p-3 bg-red-500/20 text-red-400 rounded-lg border border-red-500/30">
              {loginError}
            </div>
          )}
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-5">
              <label className="block text-sm font-medium text-[var(--text-muted)] mb-2" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                  <FaEnvelope />
                </div>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="pl-10 w-full p-3 bg-[var(--background-light)] border border-gray-700 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent text-white"
                  placeholder="seu.email@exemplo.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-[var(--text-muted)] mb-2" htmlFor="senha">
                Senha
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                  <FaLock />
                </div>
                <input
                  id="senha"
                  type="password"
                  {...register('senha')}
                  className="pl-10 w-full p-3 bg-[var(--background-light)] border border-gray-700 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent text-white"
                  placeholder="••••••••"
                />
              </div>
              {errors.senha && (
                <p className="text-red-400 text-sm mt-1">{errors.senha.message}</p>
              )}
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('lembrar')}
                  className="mr-2 rounded bg-[var(--background-light)] border-gray-700 text-[var(--primary)]"
                />
                <span className="text-sm text-[var(--text-muted)]">Lembrar de mim</span>
              </label>
              <Link href="/recuperar-senha" className="text-sm text-[var(--primary)] hover:underline">
                Esqueceu a senha?
              </Link>
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center py-3"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>Entrar</>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-[var(--text-muted)]">
              Não tem uma conta?{' '}
              <Link href="/registro" className="text-[var(--primary)] font-medium hover:underline">
                Cadastre-se agora
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
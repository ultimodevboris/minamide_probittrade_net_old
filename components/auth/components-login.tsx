'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import ComponentsLoginForm from '@/components/auth/components-login-form';
import ComponentsRegisterForm from '@/components/auth/components-register-form';
import IconUser from '@/components/icon/icon-user';
import IconUserPlus from '@/components/icon/icon-user-plus';
import IconGoogle from '@/components/icon/icon-google';
import { IRootState } from '@/store';
import { getTranslation } from '@/i18n';

const ComponentsAuthLogin = () => {
  const isAuthenticated = useSelector((state: IRootState) => state.authConfig.isAuthenticated);
  const [tabs, setTabs] = useState<string>('login');
  const router = useRouter();
  const { t, i18n } = getTranslation();

  const toggleTabs = (name: string) => {
    setTabs(name);
  };

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, []);

  return (
    <div>
      <div>
        <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex">
          <li className="inline-block">
            <button
              onClick={() => toggleTabs('login')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                tabs === 'login' ? '!border-primary text-primary' : ''
              }`}
            >
              <IconUser />
              {t('sign_in')}
            </button>
          </li>
          <li className="inline-block">
            <button
              onClick={() => toggleTabs('register')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                tabs === 'register' ? '!border-primary text-primary' : ''
              }`}
            >
              <IconUserPlus />
              {t('create_account')}
            </button>
          </li>
        </ul>
      </div>

      {tabs === 'login' ? (
        <>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="panel">
              <ComponentsLoginForm />

              <div className="relative my-7 text-center md:mb-9">
                <span className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2 bg-white-light dark:bg-white-dark"></span>
                <span className="relative bg-white px-2 font-bold uppercase text-white-dark dark:bg-dark dark:text-white-light">
                  {t('or')}
                </span>
              </div>
              <div className="mb-8 md:mb-[40px]">
                <ul className="flex justify-center gap-3.5 text-white">
                  <li>
                    <Link
                      href="#"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)',
                      }}
                      title={t('sign_in_with_google')}
                    >
                      <IconGoogle />
                    </Link>
                  </li>
                </ul>
              </div>
              {/* forgot your password */}
              <div className="text-center dark:text-white">
                <Link
                  href="#"
                  className="uppercase text-primary underline transition hover:text-black dark:hover:text-white"
                >
                  {t('forgot_ur_pwd_qm')}
                </Link>
              </div>
              {/* terms and policy */}
              {i18n.language === 'en' && (
                <div className="mt-8 text-center dark:text-white">
                  By using our site, you agree to our{' '}
                  <Link
                    href="/terms"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Terms of Service & Trading Guidelines
                  </Link>{' '}
                  &{' '}
                  <Link
                    href="/privacy-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Privay Policy
                  </Link>{' '}
                  &{' '}
                  <Link
                    href="/risk-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Risk Policy
                  </Link>
                </div>
              )}
              {i18n.language === 'ja' && (
                <div className="mt-8 text-center dark:text-white">
                  当サイトをご利用いただくことで、
                  <Link
                    href="/terms"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    利用規約、取引ガイドライン
                  </Link>
                  、
                  <Link
                    href="/privacy-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    プライバシーポリシー
                  </Link>
                  、
                  <Link
                    href="/risk-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    リスクポリシー
                  </Link>
                  に同意したものとみなされます。
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        ''
      )}
      {tabs === 'register' ? (
        <>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="panel">
              <ComponentsRegisterForm />

              <div className="relative my-7 text-center md:mb-9">
                <span className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2 bg-white-light dark:bg-white-dark"></span>
                <span className="relative bg-white px-2 font-bold uppercase text-white-dark dark:bg-dark dark:text-white-light">
                  {t('or')}
                </span>
              </div>
              <div className="mb-8 md:mb-[40px]">
                <ul className="flex justify-center gap-3.5 text-white">
                  <li>
                    <Link
                      href="#"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)',
                      }}
                      title={t('sign_up_with_google')}
                    >
                      <IconGoogle />
                    </Link>
                  </li>
                </ul>
              </div>
              {/* already have account */}
              <div className="text-center dark:text-white">
                {t('already_have_account_qm')}{' '}
                <Link
                  href="/auth/boxed-signin"
                  className="uppercase text-primary underline transition hover:text-black dark:hover:text-white"
                >
                  {t('sign_in')}
                </Link>
              </div>
              {/* terms and policy */}
              {i18n.language === 'en' && (
                <div className="mt-8 text-center dark:text-white">
                  By using our site, you agree to our{' '}
                  <Link
                    href="/terms"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Terms of Service & Trading Guidelines
                  </Link>{' '}
                  &{' '}
                  <Link
                    href="/privacy-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Privay Policy
                  </Link>{' '}
                  &{' '}
                  <Link
                    href="/risk-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    Risk Policy
                  </Link>
                </div>
              )}
              {i18n.language === 'ja' && (
                <div className="mt-8 text-center dark:text-white">
                  当サイトをご利用いただくことで、
                  <Link
                    href="/terms"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    利用規約、取引ガイドライン
                  </Link>
                  、
                  <Link
                    href="/privacy-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    プライバシーポリシー
                  </Link>
                  、
                  <Link
                    href="/risk-policy"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                  >
                    リスクポリシー
                  </Link>
                  に同意したものとみなされます。
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        ''
      )}
    </div>
  );
};

export default ComponentsAuthLogin;

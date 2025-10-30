'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

import IconLockDots from '@/components/icon/icon-lock-dots';
import IconMail from '@/components/icon/icon-mail';
import IconUser from '@/components/icon/icon-user';
import { getTranslation } from '@/i18n';

const ComponentsRegisterForm = () => {
  const router = useRouter();
  const { t } = getTranslation();

  const submitForm = (e: any) => {
    e.preventDefault();
    router.push('/');
  };

  return (
    <form className="space-y-5 dark:text-white" onSubmit={submitForm}>
      <div>
        <label htmlFor="Name">{t('name')}</label>
        <div className="relative text-white-dark">
          <input
            id="Name"
            type="text"
            placeholder={t('enter_name')}
            className="form-input ps-10 placeholder:text-white-dark"
          />
          <span className="absolute start-4 top-1/2 -translate-y-1/2">
            <IconUser fill={true} />
          </span>
        </div>
      </div>
      <div>
        <label htmlFor="Email">{t('email')}</label>
        <div className="relative text-white-dark">
          <input
            id="Email"
            type="email"
            placeholder={t('enter_email')}
            className="form-input ps-10 placeholder:text-white-dark"
          />
          <span className="absolute start-4 top-1/2 -translate-y-1/2">
            <IconMail fill={true} />
          </span>
        </div>
      </div>
      <div>
        <label htmlFor="Password">{t('password')}</label>
        <div className="relative text-white-dark">
          <input
            id="Password"
            type="password"
            placeholder={t('enter_pwd')}
            className="form-input ps-10 placeholder:text-white-dark"
          />
          <span className="absolute start-4 top-1/2 -translate-y-1/2">
            <IconLockDots fill={true} />
          </span>
        </div>
      </div>
      <div>
        <label htmlFor="ConfirmPwd">{t('confirm_pwd')}</label>
        <div className="relative text-white-dark">
          <input
            id="ConfirmPwd"
            type="password"
            placeholder={t('enter_pwd_again')}
            className="form-input ps-10 placeholder:text-white-dark"
          />
          <span className="absolute start-4 top-1/2 -translate-y-1/2">
            <IconLockDots fill={true} />
          </span>
        </div>
      </div>
      <button
        type="submit"
        className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]"
      >
        {t('sign_up')}
      </button>
    </form>
  );
};

export default ComponentsRegisterForm;

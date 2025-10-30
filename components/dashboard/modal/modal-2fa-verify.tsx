import React, { Fragment } from 'react';
import { Transition, Dialog } from '@headlessui/react';

import IconMenuChat from '@/components/icon/menu/icon-menu-chat';
import IconUser from '@/components/icon/icon-user';
import IconX from '@/components/icon/icon-x';
import { getTranslation } from '@/i18n';

type ModalProps = {
  isShow: boolean;
  setIsShow: (param: boolean) => void;
};

const Modal2FaVerify: React.FC<ModalProps> = ({ isShow, setIsShow }) => {
  const { t } = getTranslation();

  return (
    <Transition appear show={isShow} as={Fragment}>
      <Dialog as="div" open={isShow} onClose={() => setIsShow(false)}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0" />
        </Transition.Child>
        <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
          <div className="flex min-h-screen items-start justify-center px-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                  <div className="text-lg font-bold"></div>
                  <button type="button" className="text-white-dark hover:text-dark" onClick={() => setIsShow(false)}>
                    <IconX />
                  </button>
                </div>
                {/* secure your account */}
                <div className="flex items-center justify-center p-5 text-base font-medium text-[#1f2937] dark:text-white-dark/70">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f2f3] dark:bg-white/10">
                    <IconMenuChat className="h-7 w-7" />
                    <img
                      src="/assets/images/green-badge-padlock.svg"
                      className="asset-currency-icon absolute -right-2 bottom-0 z-20"
                      alt="secure your account"
                    />
                  </span>
                </div>
                <div className="p-5 pt-0">
                  <div className="text-center text-sm text-white-dark">
                    <h2 className="text-lg">{t('secure_ur_account')}</h2>
                    <p>{t('enable_2fa_enable_transfers')}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => setIsShow(false)}
                      className="btn btn-primary ltr:ml-4 rtl:mr-4"
                    >
                      {t('enable_2fa')}
                    </button>
                  </div>
                </div>
                {/* verify your account */}
                <div className="flex items-center justify-center p-5 text-base font-medium text-[#1f2937] dark:text-white-dark/70">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f2f3] dark:bg-white/10">
                    <IconUser fill={true} className="h-7 w-7" />
                    <img
                      src="/assets/images/green-badge-check.svg"
                      className="asset-currency-icon absolute -right-2 bottom-0 z-20"
                      alt="verify your account"
                    />
                  </span>
                </div>
                <div className="p-5 pt-0">
                  <div className="text-center text-sm text-white-dark">
                    <h2 className="text-lg">{t('verify_ur_account')}</h2>
                    <p>{t('complete_account_veri_enable_transfers')}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => setIsShow(false)}
                      className="btn btn-primary ltr:ml-4 rtl:mr-4"
                    >
                      {t('complete_veri')}
                    </button>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal2FaVerify;

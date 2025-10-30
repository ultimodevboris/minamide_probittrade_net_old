'use client';

import React, { useState } from 'react';
import { Switch } from '@headlessui/react';
import { Tooltip } from 'flowbite-react';

import DropdownMarket from '@/components/dashboard/exchange/dropdown-market';
import DropdownLimit from '@/components/dashboard/exchange/dropdown-limit';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import IconCreditCard from '@/components/icon/icon-credit-card';
import { getTranslation } from '@/i18n';
import { formatNum } from '@/utils/helpers';

const MarketLimitCard: React.FC = () => {
  const [isOpenMarket, setIsOpenMarket] = useState<boolean>(false);
  const [isOpenLimit, setIsOpenLimit] = useState<boolean>(false);
  const [isStopTrigger, setIsStopTrigger] = useState<boolean>(false);
  const { t } = getTranslation();
  const txtToggleStop =
    'When activated, this toggle converts Market and Limit orders into Stop Market and Stop Limit orders, respectively';
  const txtBuyBtcInfo = 'Amount and Stop Price should be more than 0';

  return (
    <div className="card rounded-md border py-2 dark:border-gray-700">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between border-b px-2 pb-2 dark:border-b-gray-600">
        <div className="flex space-x-2">
          <DropdownMarket isOpen={isOpenMarket} setIsOpen={setIsOpenMarket} />
          <DropdownLimit isOpen={isOpenLimit} setIsOpen={setIsOpenLimit} />
        </div>
        <div className="flex">
          <label className="flex items-center pe-2 pt-1">
            <Switch
              checked={isStopTrigger}
              onChange={setIsStopTrigger}
              className={`${isStopTrigger ? 'bg-slate-500 dark:bg-slate-600' : 'bg-gray-300 dark:bg-gray-400'}
                relative inline-flex h-[20px] w-[40px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75`}
            >
              <span
                aria-hidden="true"
                className={`${isStopTrigger ? 'translate-x-5' : 'translate-x-0'}
                  pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out dark:bg-gray-100`}
              />
            </Switch>
          </label>
          <span className="me-2 pt-[6px] text-xs font-semibold text-gray-700 dark:text-gray-500">
            {t('stop_trigger')}
          </span>
          <Tooltip content={txtToggleStop} className="w-96">
            <IconInfoCircle className="me-2 mt-[6px] h-4 w-4" />
          </Tooltip>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-2 gap-4 px-2">
        {/* Buy Section */}
        <div className="space-y-4 pb-2">
          <div className="mb-3 flex justify-between font-semibold">
            <div className="px-1 text-sm">{t('buy_btc')}</div>
            <div className="flex px-1 text-right text-xs font-bold">
              <IconCreditCard className="me-1 h-4 w-4" />
              {formatNum(0.0, 6)} USD
            </div>
          </div>

          <div className="mb-3 flex justify-between font-semibold">
            <div className="px-1 text-sm">{t('price')}</div>
            <div className="px-1 text-right text-xs font-bold">{formatNum(69122.48, 2)} USD</div>
          </div>

          <div className="relative">
            <span className="absolute left-2 top-[9px] text-xs font-bold text-gray-600">{t('stop_price')}</span>
            <input
              type="number"
              className="w-full rounded-md border-0 bg-gray-100 py-2 pe-9 ps-[85px] text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:bg-gray-400 dark:text-gray-700"
              placeholder="0"
              disabled={false}
            />
            <span className="absolute right-2 top-[9px] text-xs font-bold text-gray-600">USD</span>
          </div>
          <div className="relative">
            <span className="absolute left-2 top-[9px] text-xs font-bold text-gray-600">{t('amount')}</span>
            <input
              type="number"
              className="w-full rounded-md border-0 bg-gray-100 py-2 pe-9 ps-[85px] text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:bg-gray-400 dark:text-gray-700"
              placeholder="0"
              disabled={false}
            />
            <span className="absolute right-2 top-[9px] text-xs font-bold text-gray-600">USD</span>
          </div>

          <div className="space-y-0">
            <div className="mb-2 flex items-center justify-between text-xs text-gray-600">
              <span className="m-auto font-semibold">0%</span>
            </div>
            <input type="range" className="w-full accent-slate-500" />
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="space-y-0">
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('selling')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(2509.71424, 6)} USD</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('price')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(72485.08, 2)} USD</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('fees')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.0010402, 8)} BTC</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('total')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.03358367, 8)} BTC</div>
            </div>
          </div>

          <button
            className="flex w-full justify-center rounded bg-gray-300 px-4 py-2 font-bold text-slate-500 hover:bg-gray-500 hover:text-white dark:bg-gray-600 dark:text-white dark:hover:bg-gray-800"
            disabled={false}
          >
            {t('buy_btc').toUpperCase()}
            <Tooltip content={txtBuyBtcInfo} className="w-auto">
              <IconInfoCircle className="m-auto ms-1 mt-[1px] h-4 w-4 text-red-600" />
            </Tooltip>
          </button>
          <div className="flex items-center">
            <button className="m-auto rounded border border-indigo-400 bg-transparent px-4 py-1 font-semibold text-indigo-600 hover:border-transparent hover:bg-indigo-500 hover:text-white dark:border-gray-600">
              {t('log_in')}
            </button>
          </div>
        </div>

        {/* Sell Section */}
        <div className="space-y-4 pb-2">
          <div className="mb-3 flex justify-between font-semibold">
            <div className="px-1 text-sm">{t('sell_btc')}</div>
            <div className="flex px-1 text-right text-xs font-bold">
              <IconCreditCard className="me-1 h-4 w-4" />
              {formatNum(0.80407539, 8)} BTC
            </div>
          </div>

          <div className="mb-3 flex justify-between font-semibold">
            <div className="px-1 text-sm">{t('price')}</div>
            <div className="px-1 text-right text-xs font-bold">{formatNum(72309.5, 2)} USD</div>
          </div>

          <div className="relative">
            <span className="absolute left-2 top-[9px] text-xs font-bold text-gray-600">{t('stop_price')}</span>
            <input
              type="number"
              className="w-full rounded-md border-0 bg-gray-100 py-2 pe-9 ps-[85px] text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:bg-gray-400 dark:text-gray-700"
              placeholder="0"
              disabled={false}
            />
            <span className="absolute right-2 top-[9px] text-xs font-bold text-gray-600">USD</span>
          </div>
          <div className="relative">
            <span className="absolute left-2 top-[9px] text-xs font-bold text-gray-600">{t('amount')}</span>
            <input
              type="number"
              className="w-full rounded-md border-0 bg-gray-100 py-2 pe-9 ps-[85px] text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:bg-gray-400 dark:text-gray-700"
              placeholder="0"
              disabled={false}
            />
            <span className="absolute right-2 top-[9px] text-xs font-bold text-gray-600">BTC</span>
          </div>

          <div className="space-y-0">
            <div className="mb-2 flex items-center justify-between text-xs text-gray-600">
              <span className="m-auto font-semibold">0%</span>
            </div>
            <input type="range" className="w-full accent-slate-500" />
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="space-y-0">
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('selling')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.0, 8)} BTC</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('price')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.0, 2)} USD</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('fees')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.0, 6)} USD</div>
            </div>
            <div className="flex justify-between font-bold text-slate-600">
              <div className="px-1 text-xs">{t('total')}:</div>
              <div className="px-1 text-right text-xs">{formatNum(0.0, 6)} USD</div>
            </div>
          </div>

          <button
            className="flex w-full justify-center rounded bg-gray-300 px-4 py-2 font-bold text-slate-500 hover:bg-gray-500 hover:text-white dark:bg-gray-600 dark:text-white dark:hover:bg-gray-800"
            disabled={false}
          >
            {t('sell_btc').toUpperCase()}
          </button>
          <div className="flex items-center">
            <button className="m-auto rounded border border-indigo-400 bg-transparent px-4 py-1 font-semibold text-indigo-600 hover:border-transparent hover:bg-indigo-500 hover:text-white dark:border-gray-600">
              {t('log_in')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketLimitCard;

'use client';

import React, { useState } from 'react';

import IconSearch from '@/components/icon/icon-search';
import IconStar from '@/components/icon/icon-star';
import { getTranslation } from '@/i18n';
import { formatNum } from '@/utils/helpers';
import { EXCHANGE_ASSETS_LIST } from '@/store/ultimoConst';

type InstrumentProps = {
  lastPrice: number;
  high24h: number;
  low24h: number;
  change24h: number;
};

const SelAssetInstrument: React.FC<InstrumentProps> = ({ lastPrice, high24h, low24h, change24h }) => {
  const [showMyBackdrop, setShowMyBackdrop] = useState<boolean>(false);
  const [showMyModal, setShowMyModal] = useState<boolean>(false);
  const { t } = getTranslation();

  const onTapAssetInstrument = () => {
    try {
      setShowMyBackdrop(true);
      setShowMyModal(true);
    } catch (err) {
      console.error('onTapAssetInstrument:', err);
    }
  };

  const onTapMyBackdrop = () => {
    try {
      setShowMyBackdrop(false);
      setShowMyModal(false);
    } catch (err) {
      console.error('onTapMyBackdrop:', err);
    }
  };

  return (
    <div className="card mb-2 rounded-lg">
      <div className="card-header border-b py-2 dark:border-b-gray-600">
        <div className="flex">
          {/* Instrument Selector */}
          <div className="relative w-1/3 px-1 text-center">
            <button
              type="button"
              className="btn instrument-select flex items-center justify-center gap-2 rounded px-2 py-2 font-semibold shadow dark:border-gray-600 dark:hover:bg-gray-700"
              onClick={onTapAssetInstrument}
            >
              <div className="asset-icon flex items-center">
                <img
                  src="/assets/images/crypto-icons/btc.svg"
                  className="asset-currency-icon z-20 h-[20px] w-[20px]"
                  alt="BTC"
                />
                <img
                  src="/assets/images/crypto-icons/usdt.svg"
                  className="asset-icon-second z-10 -ml-2 mt-2 h-[20px] w-[20px]"
                  alt="USDT"
                />
              </div>
              BTC/USDT
              <span className="text-base">&#9662;</span>
            </button>

            {showMyBackdrop && <div className="instrument-elm-shadow z-[1031]" onClick={onTapMyBackdrop}></div>}
            {showMyModal && (
              <div
                className="z-[1031] w-80 rounded-lg bg-white py-2 shadow-lg dark:bg-gray-800"
                id="instrument-select-content-exchange"
              >
                <div className="relative border-b px-2 pb-2 dark:border-b-gray-500">
                  <input
                    type="text"
                    className="p2-6 w-full rounded-md border py-2 pe-4 ps-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:bg-gray-600 dark:text-gray-300"
                    placeholder={t('search')}
                  />
                  <span className="absolute right-2 top-2 text-gray-500">
                    <IconSearch className="mx-auto me-1 pt-1 text-black" />
                  </span>
                </div>
                <ul className="list-group divide-y divide-gray-200 dark:divide-gray-700">
                  {EXCHANGE_ASSETS_LIST.map((item, index) => (
                    <li
                      className="flex cursor-pointer items-center py-1"
                      key={index}
                      onClick={() => alert(item.caption)}
                    >
                      <IconStar className="mx-3 h-3.5 w-3.5" />
                      <div className="flex">
                        <img
                          src={`/assets/images/crypto-icons/${item.icon}.svg`}
                          className="asset-currency-icon z-[1034] h-[24px] w-[24px]"
                          alt={item.label}
                        />
                        <img
                          src={`/assets/images/crypto-icons/${item.icon2}.svg`}
                          className="asset-icon-second z-[1032] -ml-2 mt-2 h-[24px] w-[24px]"
                          alt={item.label2}
                        />
                      </div>
                      <div className="flex-1 ps-8 text-left">
                        <div className={`text-gray-800 dark:text-gray-400 ${index === 0 ? 'font-bold' : ''}`}>
                          {item.caption}
                        </div>
                      </div>
                      <div className={`pe-2 text-gray-600 dark:text-gray-500 ${index === 0 ? 'font-bold' : ''}`}>
                        {item.price}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="w-1/6 px-1">
            <span className="block pt-1 text-xs font-semibold text-gray-500">{t('last_price')}</span>
            <span className="mt-2 block text-xs font-bold text-zinc-600">{formatNum(lastPrice, 2)}</span>
          </div>

          <div className="w-1/6 px-1">
            <span className="block pt-1 text-xs font-semibold text-gray-500">{t('24h_high')}</span>
            <span className="mt-2 block text-xs font-bold text-zinc-600">{formatNum(high24h, 2)}</span>
          </div>

          <div className="w-1/6 px-1">
            <span className="block pt-1 text-xs font-semibold text-gray-500">{t('24h_low')}</span>
            <span className="mt-2 block text-xs font-bold text-zinc-600">{formatNum(low24h, 2)}</span>
          </div>

          <div className="w-1/6 px-1">
            <span className="block pt-1 text-xs font-semibold text-gray-500">{t('24h_change')}</span>
            <span className="mt-2 block text-xs font-bold text-green-500">{formatNum(change24h, 2)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelAssetInstrument;

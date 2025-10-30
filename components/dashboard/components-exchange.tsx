'use client';

import Link from 'next/link';
import React, { useEffect, useState, useLayoutEffect } from 'react';
import { useSelector } from 'react-redux';
import ClickAwayListener from 'react-click-away-listener';

import BreadcrumbPageslug from '@/components/layouts/breadcrumb-pageslug';
import ExchangeOrderBook from '@/components/dashboard/exchange/order-book';
import SelAssetInstrument from '@/components/dashboard/exchange/sel-asset-instrument';
import MarketLimitCard from '@/components/dashboard/exchange/market-limit-card';
import MarketsStats from '@/components/dashboard/exchange/markets-stats';
import FundsList from '@/components/dashboard/exchange/funds-list';
import ExchangeHistoryTabs from '@/components/dashboard/exchange/exchange-history-tabs';
import Modal2FaVerify from '@/components/dashboard/modal/modal-2fa-verify';
import IconSearch from '@/components/icon/icon-search';
import { IRootState } from '@/store';
import { getTranslation } from '@/i18n';
import {
  EXCHANGE_ORDER_ASKS,
  EXCHANGE_ORDER_BIDS,
  EXCHANGE_MARKETS_STATS,
  EXCHANGE_FUNDS_LIST,
} from '@/store/ultimoConst';
import { formatNum } from '@/utils/helpers';

const ComponentsExchange: React.FC = () => {
  const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
  const isAuthenticated = useSelector((state: IRootState) => state.authConfig.isAuthenticated);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [marketsFocus, setMarketsFocus] = useState<boolean>(false);
  const [marketsSearchWd, setMarketsSearchWd] = useState<string>('');
  const [showModal2Fa, setShowModal2Fa] = useState<boolean>(false);
  const { t } = getTranslation();

  useLayoutEffect(() => {
    const script = document.createElement('script');
    script.src = '/assets/js/s3.tradingview.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    setIsMounted(true);

    if (!isAuthenticated) {
      setShowModal2Fa(true);
    }
  }, []);

  const initTradingView = () => {
    try {
      setTimeout(() => {
        if (TradingView) {
          new TradingView.widget({
            autosize: true,
            symbol: 'OANDA:BTCUSD',
            interval: '5',
            timezone: 'exchange',
            theme: isDark ? 'dark' : 'light',
            style: '1',
            locale: 'en',
            toolbar_bg: '#f1f3f6',
            enable_publishing: false,
            hide_top_toolbar: false,
            save_image: false,
            container_id: 'tradingview_chart',
          });
        }
      }, 500);
    } catch (err) {
      console.error('TradingView Widget:', err);
    }
  };

  useEffect(() => {
    initTradingView();
  }, [isDark]);

  const overlaySearchClick = () => {
    setMarketsFocus(true);
  };

  const overlaySearchClickAway = () => {
    setMarketsFocus(false);
  };

  const handleSearchwdChange = (e: any) => {
    setMarketsSearchWd(e.target.value);
  };

  return (
    <div>
      <BreadcrumbPageslug category="pages" title="exchange" />

      <div className="pt-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Order Book */}
          <div className="panel h-full px-0 py-4 shadow-md sm:col-span-1">
            <div className="mb-6 border-b px-4 pb-4 text-lg font-semibold dark:border-b-gray-600">
              {t('order_book')}
            </div>
            <ExchangeOrderBook
              orderAsks={EXCHANGE_ORDER_ASKS}
              orderBids={EXCHANGE_ORDER_BIDS}
              spread={310.32}
              priceUSD={68666.78}
            />
          </div>

          {/* Assets, TradingView Chart, Market_Limit Buy & Sell */}
          <div className="panel h-full p-0 shadow-md sm:col-span-2 xl:col-span-2">
            <SelAssetInstrument lastPrice={68961.27} high24h={69244.54} low24h={67464.59} change24h={2.01} />

            <div className="card tradingview-widget-wrap mb-2">{isMounted && <div id="tradingview_chart"></div>}</div>

            <MarketLimitCard />
          </div>

          {/* Markets, Funds */}
          <div className="panel h-full px-0 pb-4 pt-2 shadow-md sm:col-span-1">
            <div className="mb-[10px]">
              <div className="border-b px-4 pb-2 text-lg text-sm font-semibold dark:border-b-gray-600">
                {t('markets')}
                <form>
                  <ClickAwayListener onClickAway={overlaySearchClickAway}>
                    <div
                      className="search-form-overlay relative h-7 w-full rounded-md border border-white-dark/20"
                      onClick={overlaySearchClick}
                    >
                      <input
                        type="text"
                        placeholder={t('search')}
                        className={`peer form-input hidden h-full border-0 bg-white placeholder:tracking-wider focus:outline-none focus:ring-2 focus:ring-zinc-500 ltr:pl-12 rtl:pr-12 ${
                          marketsFocus ? '!block' : ''
                        }`}
                        value={marketsSearchWd}
                        onChange={handleSearchwdChange}
                      />
                      <button
                        type="button"
                        className={`absolute inset-y-0 my-auto flex h-8 w-8 items-center justify-center p-0 text-dark/70 peer-focus:text-primary ltr:right-1 rtl:left-1 ${
                          marketsFocus ? '!ltr:!right-auto ltr:left-1 rtl:right-1' : ''
                        }`}
                      >
                        <IconSearch className="mx-auto h-4 w-4" />
                      </button>
                    </div>
                  </ClickAwayListener>
                </form>
              </div>

              <MarketsStats statsData={EXCHANGE_MARKETS_STATS} searchwd={marketsSearchWd} />
            </div>

            <div className="card mb-2 rounded-md border-t dark:border-t-gray-600">
              <div className="border-b px-4 py-3 text-lg font-semibold dark:border-b-gray-600">{t('funds')}</div>
              <div className="card-body pb-2 pt-2">
                <div className="px-2">
                  <button
                    className="flex w-full justify-center rounded bg-indigo-500 px-4 py-2 font-bold text-white hover:bg-indigo-400"
                    disabled={false}
                  >
                    {t('transfer')}
                  </button>
                  <div className="flex justify-center py-4">
                    <Link href="#" className="font-bold text-indigo-500 underline">
                      Log In
                    </Link>
                    <span className="ms-1">to trade</span>
                  </div>
                </div>

                <div className="mb-3 flex justify-between text-xs font-bold text-gray-500">
                  <div className="ps-4">{t('asset')}</div>
                  <div className="pe-4 text-right">{t('balance')}</div>
                </div>
                <div className="mx-2 space-y-1 border-b pb-2 dark:border-b-gray-700">
                  {/* Asset 1 */}
                  <div className="relative flex items-center py-1">
                    <div className="col-asset relative flex text-xs">
                      <img
                        src={`/assets/images/crypto-icons/btc.svg`}
                        className="asset-currency-icon h-[20px] w-[20px]"
                        alt="BTC"
                      />
                      <span className="ms-2 pt-[2px]">BTC</span>
                    </div>
                    <div className="col-balance relative flex-1 text-right text-xs text-gray-600 dark:text-gray-500">
                      {formatNum(0.80407539, 8)}
                    </div>
                  </div>
                  {/* Asset 2 */}
                  <div className="relative flex items-center py-1">
                    <div className="col-asset relative flex text-xs">
                      <img
                        src={`/assets/images/crypto-icons/usd.svg`}
                        className="asset-currency-icon h-[20px] w-[20px]"
                        alt="USD"
                      />
                      <span className="ms-2 pt-[2px]">USD</span>
                    </div>
                    <div className="col-balance relative flex-1 text-right text-xs text-gray-600 dark:text-gray-500">
                      {formatNum(4563.1168, 8)}
                    </div>
                  </div>
                </div>
                <FundsList fundsData={EXCHANGE_FUNDS_LIST} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="panel mt-4 shadow-md">
            <ExchangeHistoryTabs />
          </div>
        </div>
      </div>

      <Modal2FaVerify isShow={showModal2Fa} setIsShow={setShowModal2Fa} />
    </div>
  );
};

export default ComponentsExchange;

'use client';

import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import ClickAwayListener from 'react-click-away-listener';

import BreadcrumbPageslug from '@/components/layouts/breadcrumb-pageslug';
import Modal2FaVerify from '@/components/dashboard/modal/modal-2fa-verify';
import IconStar from '@/components/icon/icon-star';
import IconSearch from '@/components/icon/icon-search';
import { IRootState } from '@/store';
import { MARKETS_TABLE_DATA } from '@/store/ultimoConst';
import { getTranslation } from '@/i18n';
import { formatNum } from '@/utils/helpers';

const ComponentsMarkets = () => {
  const isAuthenticated = useSelector((state: IRootState) => state.authConfig.isAuthenticated);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [marketsFocus, setMarketsFocus] = useState<boolean>(false);
  const [marketsSearchWd, setMarketsSearchWd] = useState<string>('');
  const [showModal2Fa, setShowModal2Fa] = useState<boolean>(false);
  const { t } = getTranslation();

  useEffect(() => {
    setIsMounted(true);

    if (!isAuthenticated) {
      setShowModal2Fa(true);
    }
  }, []);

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
      <BreadcrumbPageslug category="pages" title="markets" />

      <div className="pt-5">
        <div className="mb-6 grid gap-6">
          <div className="panel h-full p-0">
            <div className="items-start p-5 dark:text-white-light">
              <form className="w-60">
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

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th className="ltr:rounded-l-md rtl:rounded-r-md">Watch</th>
                    <th>Pair</th>
                    <th>Price</th>
                    <th>Change (24hr)</th>
                    <th>Graph (24hr)</th>
                    <th className="text-center ltr:rounded-r-md rtl:rounded-l-md">&nbsp;</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKETS_TABLE_DATA.map((item, index) => (
                    <tr key={index}>
                      <td className="font-semibold">
                        <IconStar className={`mx-1 mt-[2px] h-3 w-3 ${item.isWatch && 'text-red-600'}`} />
                      </td>
                      <td className="whitespace-nowrap">
                        <div className="flex">
                          <img
                            src={`/assets/images/crypto-icons/${item.icon1}.svg`}
                            className="asset-currency-icon z-[34] h-[24px] w-[24px]"
                            alt={item.label1}
                          />
                          <img
                            src={`/assets/images/crypto-icons/${item.icon2}.svg`}
                            className="asset-icon-second z-[32] -ml-2 mt-2 h-[24px] w-[24px]"
                            alt={item.label2}
                          />
                          <span className="ps-1 pt-[6px]">{item.caption}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap">{formatNum(item.price, item.price < 1 ? 8 : 2)}</td>
                      <td
                        className={item.isPriceUp !== 0 ? (item.isPriceUp > 0 ? 'text-green-500' : 'text-red-500') : ''}
                      >
                        {item.isPriceUp > 0 && <span className="text-lg">&#9652;</span>}
                        {item.isPriceUp < 0 && <span className="text-lg">&#9662;</span>}
                        {formatNum(item.priceDiffRate, 2)}%
                      </td>
                      <td className="text-center">
                        {isMounted && (
                          <div
                            style={{
                              overflowY: 'hidden',
                              marginTop: item.isPriceUp === 0 ? '-2.5rem' : '0rem',
                            }}
                          >
                            <ReactApexChart
                              series={item.graphData.series}
                              options={item.graphData.options}
                              type="line"
                              height={45}
                              width={'50%'}
                            />
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                          onClick={() => {}}
                        >
                          Trade
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Modal2FaVerify isShow={showModal2Fa} setIsShow={setShowModal2Fa} />
    </div>
  );
};

export default ComponentsMarkets;

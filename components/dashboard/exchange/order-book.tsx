import React from 'react';

import { getTranslation } from '@/i18n';
import { formatNum } from '@/utils/helpers';

type OrderProps = {
  price: number;
  quantity: number;
  total: number;
  barWidth: number;
};

type OrderBookProps = {
  orderAsks: OrderProps[];
  orderBids: OrderProps[];
  spread: number;
  priceUSD: number;
};

const ExchangeOrderBook: React.FC<OrderBookProps> = ({ orderAsks, orderBids, spread, priceUSD }) => {
  const { t } = getTranslation();

  return (
    <div className="card-body">
      <div className="mb-3 flex justify-between text-xs font-bold text-gray-500">
        <div className="px-2">{t('price')}</div>
        <div className="text-center">{t('quantity')}</div>
        <div className="px-2 text-right">{t('total')}</div>
      </div>

      <div className="orderbook-asks space-y-1">
        {orderAsks.map((ask, index) => (
          <div key={index} className="relative flex items-center py-1">
            <div
              className="absolute inset-0 rounded-e-md bg-red-300 opacity-50"
              style={{ width: `${ask.barWidth}%` }}
            ></div>
            <div className="relative flex-1 ps-1 text-xs text-red-600 dark:text-red-800">{formatNum(ask.price, 2)}</div>
            <div className="relative flex-1 text-center text-xs text-gray-600 dark:text-gray-400">
              {formatNum(ask.quantity, 8)}
            </div>
            <div className="relative flex-1 pe-1 text-right text-xs text-gray-600 dark:text-gray-400">
              {formatNum(ask.total, 2)}
            </div>
          </div>
        ))}
      </div>

      <div className="my-4 flex justify-between text-xs font-bold text-gray-400 dark:text-gray-500">
        <div className="ps-1">
          {t('spread')} | {formatNum(spread, 2)}
        </div>
        <div className="pe-1">
          {t('price_usd')} | {formatNum(priceUSD, 2)}
        </div>
      </div>

      <div className="orderbook-bids space-y-1">
        {orderBids.map((bid, index) => (
          <div key={index} className="relative flex items-center py-1">
            <div
              className="absolute inset-0 rounded-e-md bg-green-300 opacity-50"
              style={{ width: `${bid.barWidth}%` }}
            ></div>
            <div className="relative flex-1 ps-1 text-xs text-green-600 dark:text-green-900">
              {formatNum(bid.price, 2)}
            </div>
            <div className="relative flex-1 text-center text-xs text-gray-600 dark:text-gray-400">
              {formatNum(bid.quantity, 8)}
            </div>
            <div className="relative flex-1 pe-1 text-right text-xs text-gray-600 dark:text-gray-400">
              {formatNum(bid.total, 2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExchangeOrderBook;

'use client';

import Link from 'next/link';
import React, { useState } from 'react';

import HistoryOpenOrdersTable from '@/components/dashboard/exchange/history-open-orders-table';
import HistoryOrdersTable from '@/components/dashboard/exchange/history-orders-table';
import HistoryConversionTable from '@/components/dashboard/exchange/history-conversion-table';
import HistoryAccountTransactionsTable from '@/components/dashboard/exchange/history-account-transactions-table';
import { getTranslation } from '@/i18n';
import { EXCHANGE_OPEN_ORDERS_ROWDATA } from '@/store/ultimoConst';

const ExchangeHistoryTabs: React.FC = () => {
  const [historyTabs, setHistoryTabs] = useState<string>('open-orders');
  const { t } = getTranslation();

  const toggleHistoryTabs = (name: string) => {
    setHistoryTabs(name);
  };

  return (
    <>
      <div className="mt-4">
        <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex">
          <li className="inline-block">
            <button
              onClick={() => toggleHistoryTabs('open-orders')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                historyTabs === 'open-orders' ? '!border-primary text-primary' : ''
              }`}
            >
              {t('open_orders')}
            </button>
          </li>
          <li className="inline-block">
            <button
              onClick={() => toggleHistoryTabs('orders-history')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                historyTabs === 'orders-history' ? '!border-primary text-primary' : ''
              }`}
            >
              {t('orders_history')}
            </button>
          </li>
          <li className="inline-block">
            <button
              onClick={() => toggleHistoryTabs('conversion-history')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                historyTabs === 'conversion-history' ? '!border-primary text-primary' : ''
              }`}
            >
              {t('conversion_history')}
            </button>
          </li>
          <li className="inline-block">
            <button
              onClick={() => toggleHistoryTabs('account-transactions')}
              className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${
                historyTabs === 'account-transactions' ? '!border-primary text-primary' : ''
              }`}
            >
              {t('account_transactions')}
            </button>
          </li>
        </ul>
      </div>
      {/* Open Orders */}
      {historyTabs === 'open-orders' ? (
        <div>
          <div className="flex justify-center py-4">
            <Link href="#" className="font-bold text-indigo-500 underline">
              Log In
            </Link>
            <span className="ms-1">to trade</span>
          </div>

          <HistoryOpenOrdersTable tableData={EXCHANGE_OPEN_ORDERS_ROWDATA} />
        </div>
      ) : (
        ''
      )}
      {/* Orders History */}
      {historyTabs === 'orders-history' ? (
        <div>
          <div className="flex justify-center py-4">
            <Link href="#" className="font-bold text-indigo-500 underline">
              Log In
            </Link>
            <span className="ms-1">to trade</span>
          </div>

          <HistoryOrdersTable tableData={EXCHANGE_OPEN_ORDERS_ROWDATA} />
        </div>
      ) : (
        ''
      )}
      {/* Conversion History */}
      {historyTabs === 'conversion-history' ? (
        <div>
          <div className="flex justify-center py-4">
            <Link href="#" className="font-bold text-indigo-500 underline">
              Log In
            </Link>
            <span className="ms-1">to trade</span>
          </div>

          <HistoryConversionTable tableData={EXCHANGE_OPEN_ORDERS_ROWDATA} />
        </div>
      ) : (
        ''
      )}
      {/* Account Transactions */}
      {historyTabs === 'account-transactions' ? (
        <div>
          <div className="flex justify-center py-4">
            <Link href="#" className="font-bold text-indigo-500 underline">
              Log In
            </Link>
            <span className="ms-1">to trade</span>
          </div>

          <HistoryAccountTransactionsTable tableData={EXCHANGE_OPEN_ORDERS_ROWDATA} />
        </div>
      ) : (
        ''
      )}
    </>
  );
};

export default ExchangeHistoryTabs;

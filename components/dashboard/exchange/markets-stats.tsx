import React from 'react';

import IconStar from '@/components/icon/icon-star';
import { getTranslation } from '@/i18n';
import { formatNum } from '@/utils/helpers';

type StatsProps = {
  pair: string;
  price: number;
  change: number;
};

type MarketStatsProps = {
  statsData: StatsProps[];
  searchwd: string;
};

const MarketsStats: React.FC<MarketStatsProps> = ({ statsData, searchwd }) => {
  const { t } = getTranslation();
  // console.log(searchwd);

  return (
    <div className="card-body pb-2 pt-2 shadow">
      <div className="mb-3 flex justify-between text-xs font-bold text-gray-500">
        <div className="px-2">{t('pair')}</div>
        <div className="ps-6 text-center">{t('price')}</div>
        <div className="pe-4 text-right">{t('change')}</div>
      </div>

      <div className="markets-stats max-h-80 space-y-1 overflow-auto">
        {statsData.map((item, index) => (
          <div
            key={index}
            className="stat-row relative flex cursor-pointer items-center py-1"
            onClick={() => alert(item.pair)}
          >
            <div className="col-pair relative flex ps-1 text-xs">
              <IconStar className="mx-1 mt-[2px] h-2.5 w-2.5" />
              {item.pair}
            </div>
            <div className="col-price relative flex-1 text-right text-xs text-gray-600 dark:text-gray-500">
              {formatNum(item.price, 2)}
            </div>
            <div
              className={`${
                item.change > 0 ? 'text-green-500' : 'text-red-500'
              } col-change relative flex-1 pe-1 text-right text-xs`}
            >
              {formatNum(item.change, 2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketsStats;

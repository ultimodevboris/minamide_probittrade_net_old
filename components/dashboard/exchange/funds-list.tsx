import React from 'react';

import { formatNum } from '@/utils/helpers';

type FundProps = {
  asset: string;
  assetLabel: string;
  balance: number;
};

type FundListProps = {
  fundsData: FundProps[];
};

const FundsList: React.FC<FundListProps> = ({ fundsData }) => {
  return (
    <div className="funds-list mx-2 mt-2 max-h-64 space-y-1 overflow-auto pb-2">
      {fundsData.map((item, index) => (
        <div className="relative flex items-center py-1" key={index}>
          <div className="col-asset relative flex text-xs">
            <img
              src={`/assets/images/crypto-icons/${item.asset}.svg`}
              className="asset-currency-icon h-[20px] w-[20px]"
              alt={item.assetLabel}
            />
            <span className="ms-2 pt-[2px]">{item.assetLabel}</span>
          </div>
          <div className="col-balance relative flex-1 pe-1 text-right text-xs text-gray-600 dark:text-gray-500">
            {formatNum(item.balance, 8)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FundsList;

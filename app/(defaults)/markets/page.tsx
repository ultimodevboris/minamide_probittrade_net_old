import { Metadata } from 'next';
import React from 'react';

import ComponentsMarkets from '@/components/dashboard/components-markets';

export const metadata: Metadata = {
  title: 'Markets',
};

const Markets = () => {
  return <ComponentsMarkets />;
};

export default Markets;

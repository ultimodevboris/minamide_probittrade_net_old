import { Metadata } from 'next';
import React from 'react';

import ComponentsExchange from '@/components/dashboard/components-exchange';

export const metadata: Metadata = {
  title: 'Exchange',
};

const Exchange = () => {
  return <ComponentsExchange />;
};

export default Exchange;

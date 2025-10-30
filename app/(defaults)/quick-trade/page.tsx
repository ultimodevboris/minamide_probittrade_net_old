import { Metadata } from 'next';
import React from 'react';

import ComponentsQuickTrade from '@/components/dashboard/components-quick-trade';

export const metadata: Metadata = {
  title: 'Quick Trade',
};

const QuickTrade = () => {
  return <ComponentsQuickTrade />;
};

export default QuickTrade;

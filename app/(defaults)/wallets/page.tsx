import { Metadata } from 'next';
import React from 'react';

import ComponentsWallets from '@/components/dashboard/components-wallets';

export const metadata: Metadata = {
  title: 'Wallets',
};

const Wallets = () => {
  return <ComponentsWallets />;
};

export default Wallets;

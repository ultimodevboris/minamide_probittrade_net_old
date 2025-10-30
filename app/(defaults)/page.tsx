import { Metadata } from 'next';
import React from 'react';

import ComponentsDashboard from '@/components/dashboard/components-dashboard';

export const metadata: Metadata = {
  title: 'Pro Trading',
};

const UltimoSales = () => {
  /**
   * Starter Page goes here
   */
  return <ComponentsDashboard />;
};

export default UltimoSales;

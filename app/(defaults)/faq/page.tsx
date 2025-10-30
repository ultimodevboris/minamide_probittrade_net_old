import { Metadata } from 'next';
import React from 'react';

import ComponentsFaq from '@/components/supports/components-faq';

export const metadata: Metadata = {
  title: 'FAQ',
};

const Faq = () => {
  return <ComponentsFaq />;
};

export default Faq;

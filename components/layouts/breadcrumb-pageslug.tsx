import Link from 'next/link';
import React from 'react';

import { getTranslation } from '@/i18n';

interface PageslugProps {
  category?: string;
  title: string;
}

const BreadcrumbPageslug: React.FC<PageslugProps> = ({ category = 'pages', title }) => {
  const { t } = getTranslation();

  return (
    <ul className="flex space-x-2 rtl:space-x-reverse">
      <li>
        <Link href="#" className="text-primary hover:underline">
          {t(category)}
        </Link>
      </li>
      <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
        <span>{t(title)}</span>
      </li>
    </ul>
  );
};

export default BreadcrumbPageslug;

import React from 'react';

import IconInfoTriangle from '@/components/icon/icon-info-triangle';
import IconX from '@/components/icon/icon-x';
import { capital1stChar } from '@/utils/helpers';

interface AlertProps {
  category?: string;
  title: string;
  message: string;
}

const AlertWithIcon: React.FC<AlertProps> = ({ category = 'success', title, message }) => {
  return (
    <div
      className={`relative flex items-center rounded border border-${category} bg-${category}-light p-3.5 text-${category} dark:bg-${category}-dark-light ltr:border-l-[64px] rtl:border-r-[64px]`}
    >
      <span className="absolute inset-y-0 m-auto h-6 w-6 text-white ltr:-left-11 rtl:-right-11">
        <IconInfoTriangle />
      </span>
      <span className="ltr:pr-2 rtl:pl-2">
        <strong className="ltr:mr-1 rtl:ml-1">{capital1stChar(title)}!</strong>
        {message}
      </span>
      <button type="button" className="hover:opacity-80 ltr:ml-auto rtl:mr-auto">
        <IconX className="h-5 w-5" />
      </button>
    </div>
  );
};

export default AlertWithIcon;

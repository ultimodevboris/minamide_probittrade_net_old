import React from 'react';

import IconBellBing from '@/components/icon/icon-bell-bing';
import IconX from '@/components/icon/icon-x';
import { capital1stChar } from '@/utils/helpers';

interface AlertProps {
  category?: string;
  title: string;
  message: string;
  btnLabel: string;
}

const AlertCustom: React.FC<AlertProps> = ({ category = 'info', title, message, btnLabel }) => {
  return (
    <div className={`flex items-center rounded bg-${category} p-3.5 text-white`}>
      <span className="h-6 w-6 text-white ltr:mr-4 rtl:ml-4">
        <IconBellBing className="h-6 w-6" />
      </span>
      <span>
        <strong className="ltr:mr-1 rtl:ml-1">{capital1stChar(title)}!</strong>
        {message}
      </span>
      <button type="button" className="btn btn-sm bg-white text-black ltr:ml-auto rtl:mr-auto">
        {btnLabel}
      </button>
      <button type="button" className="ltr:ml-4 rtl:mr-4">
        <IconX className="h-5 w-5" />
      </button>
    </div>
  );
};

export default AlertCustom;

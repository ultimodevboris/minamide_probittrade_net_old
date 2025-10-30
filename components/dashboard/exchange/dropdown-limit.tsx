import Link from 'next/link';
import React from 'react';

import IconCaretDown from '@/components/icon/icon-caret-down';

type DropdownProps = {
  isOpen: boolean;
  setIsOpen: (param: boolean) => void;
};

const DropdownLimit: React.FC<DropdownProps> = ({ isOpen, setIsOpen }) => {
  return (
    <div className="relative inline-block text-left">
      <div className="flex">
        {/* Main Button */}
        <button
          type="button"
          className="inline-flex items-center rounded-l-sm border-b border-slate-500 bg-gray-100 px-4 py-2 font-semibold focus:outline-none dark:bg-gray-700"
          onClick={() => alert('Limit')}
        >
          Limit (GTC)
        </button>

        {/* Dropdown Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center rounded-r-sm border-b border-slate-500 bg-gray-200 px-2 font-semibold focus:outline-none dark:bg-gray-800"
        >
          <IconCaretDown />
        </button>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 z-10 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow-lg dark:border-gray-500 dark:bg-gray-600"
          onMouseLeave={() => setIsOpen(false)}
        >
          <Link
            href="#"
            className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-500"
          >
            Limit - Fill Or Kill
          </Link>
          <Link
            href="#"
            className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-500"
          >
            Limit - Immediate Or Cancel
          </Link>
          <Link
            href="#"
            className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-500"
          >
            Limit - Good Till Date
          </Link>
        </div>
      )}
    </div>
  );
};

export default DropdownLimit;

'use client';

import React, { useState, useEffect } from 'react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import sortBy from 'lodash/sortBy';

import { getTranslation } from '@/i18n';

type TransactionProps = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
  phone: string;
  isActive: boolean;
  age: number;
  company: string;
};

type TransactionsTableProps = {
  tableData: TransactionProps[];
};

const HistoryAccountTransactionsTable: React.FC<TransactionsTableProps> = ({ tableData }) => {
  const PAGE_SIZES = [10, 20, 30, 50, 100];

  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(PAGE_SIZES[0]);
  const [initialRecords, setInitialRecords] = useState(sortBy(tableData, 'id'));
  const [recordsData, setRecordsData] = useState(initialRecords);
  const [search, setSearch] = useState<string>('');
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
    columnAccessor: 'id',
    direction: 'asc',
  });
  const { t } = getTranslation();

  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  useEffect(() => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize;
    setRecordsData([...initialRecords.slice(from, to)]);
  }, [page, pageSize, initialRecords]);

  useEffect(() => {
    setInitialRecords(() => {
      return tableData.filter((item: any) => {
        return (
          item.id.toString().includes(search.toLowerCase()) ||
          item.firstName.toLowerCase().includes(search.toLowerCase()) ||
          item.lastName.toLowerCase().includes(search.toLowerCase()) ||
          item.company.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase()) ||
          item.age.toString().toLowerCase().includes(search.toLowerCase()) ||
          item.dob.toLowerCase().includes(search.toLowerCase()) ||
          item.phone.toLowerCase().includes(search.toLowerCase())
        );
      });
    });
  }, [search]);

  useEffect(() => {
    const data = sortBy(initialRecords, sortStatus.columnAccessor);
    setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    setPage(1);
  }, [sortStatus]);

  const formatDate = (date: any) => {
    if (date) {
      const dt = new Date(date);
      const month = dt.getMonth() + 1 < 10 ? '0' + (dt.getMonth() + 1) : dt.getMonth() + 1;
      const day = dt.getDate() < 10 ? '0' + dt.getDate() : dt.getDate();
      return day + '/' + month + '/' + dt.getFullYear();
    }
    return '';
  };

  return (
    <>
      <div className="panel">
        <div className="mb-4.5 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          {/* <div className="flex flex-wrap items-center"></div> */}
          <input
            type="text"
            className="form-input w-auto"
            placeholder={t('search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="datatables">
          <DataTable
            highlightOnHover
            className="table-hover whitespace-nowrap"
            records={recordsData}
            columns={[
              { accessor: 'id', title: '#', sortable: true },
              { accessor: 'firstName', sortable: true },
              { accessor: 'lastName', sortable: true },
              { accessor: 'company', title: 'Company', sortable: true },
              { accessor: 'age', title: 'Age', sortable: true },
              {
                accessor: 'dob',
                title: 'Start Date',
                sortable: true,
                render: ({ dob }) => <div>{formatDate(dob)}</div>,
              },
              { accessor: 'email', sortable: true },
              { accessor: 'phone', sortable: true },
            ]}
            totalRecords={initialRecords.length}
            recordsPerPage={pageSize}
            page={page}
            onPageChange={(p) => setPage(p)}
            recordsPerPageOptions={PAGE_SIZES}
            onRecordsPerPageChange={setPageSize}
            sortStatus={sortStatus}
            onSortStatusChange={setSortStatus}
            minHeight={200}
            paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
          />
        </div>
      </div>
    </>
  );
};

export default HistoryAccountTransactionsTable;

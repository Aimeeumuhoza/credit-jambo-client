/* eslint-disable */
// @ts-nocheck
import React from 'react';
import {
  useGlobalFilter,
  usePagination,
  useSortBy,
  useTable,
} from 'react-table';
import DataPagination from './TablePagination';

interface TableData {
  data: any[];
  columns: any[];
  title: string;
  placeholder?: string;
}

const tableDefaultProps = {
  placeholder: 'Filter by cohort, program, and rating',
};

function DataTable({
  data = [],
  columns = [],
  title,
  placeholder = tableDefaultProps.placeholder,
}: TableData) {
  const sortedData = React.useMemo(() => Array.isArray(data) ? [...data] : [], [data]);
  const sortedColumns = React.useMemo(() => Array.isArray(columns) ? [...columns] : [], [columns]);

  const {
    getTableProps,
    setGlobalFilter,
    getTableBodyProps,
    page,
    nextPage,
    previousPage,
    canPreviousPage,
    canNextPage,
    gotoPage,
    pageCount,
    setPageSize,
    pageOptions,
    headerGroups,
    prepareRow,
    state,
  } = useTable(
    {
      data: sortedData,
      columns: sortedColumns,
      initialState: { pageSize: 3 },
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const { globalFilter, pageIndex, pageSize } = state;

  return (
    <div className="bg-white shadow-md px-5 py-8 rounded-md w-full mx-auto lg:w-[80%] lg:ml-60 mb-10">
      <div className="flex items-center justify-between pb-6">
        <h2 className="text-gray-800 dark:text-black font-semibold text-xl">
          {title}
        </h2>
        <input
          value={globalFilter || ''}
          placeholder={placeholder}
          className="border-gray-300 dark:bg-dark-tertiary dark:text-black border py-2 mt-4 rounded outline-none px-5 font-sans text-xs w-52 md:w-96"
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full leading-normal border" {...getTableProps()}>
          <thead className="bg-black text-white">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    className={column.isSorted ? 'sort-asc thead p-3' : 'thead p-3'}
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                  >
                    {column.render('Header')}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {sortedData.length !== 0 ? (
              page.map((row) => {
                prepareRow(row);
                const rowTheme =
                  row.index % 2 !== 0
                    ? 'bg-light-bg dark:bg-gray-50'
                    : 'bg-white dark:bg-dark-bg';

                return (
                  <tr className={`${rowTheme} border`} {...row.getRowProps()}>
                    {row.cells.map((cell) => (
                      <td className="data-cell p-2 border" {...cell.getCellProps()}>
                        {typeof cell.value === 'string' &&
                        (cell.value.startsWith('http://') || cell.value.startsWith('https://')) ? (
                          <img
                            src={cell.value}
                            alt="Preview"
                            className="w-12 h-12 object-cover rounded-md"
                          />
                        ) : (
                          cell.render('Cell')
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={sortedColumns.length}>
                  <div className="mt-6 bg-red-100 border-red-400 text-red-700 text-center text-xl border px-4 py-3 rounded relative my-5">
                    No data currently
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <DataPagination
          pageOptions={pageOptions}
          canNextPage={canNextPage}
          gotoPage={gotoPage}
          columnLength={sortedColumns.length}
          canPreviousPage={canPreviousPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          previousPage={previousPage}
          nextPage={nextPage}
          pageCount={pageCount}
          pageIndex={pageIndex}
        />
      </div>
    </div>
  );
}

export default DataTable;
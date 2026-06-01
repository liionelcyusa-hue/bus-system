function Table({ columns, rows, actions }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-blue-500/20 text-sm">
        <thead className="bg-blue-950/70">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-left font-bold text-blue-100">
                {column.label}
              </th>
            ))}
            {actions && <th className="px-4 py-3 text-right font-bold text-blue-100">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-500/10 bg-slate-950">
          {rows.map((row) => (
            <tr key={row.id || row.passengerid || row.routecode || row.bookingid} className="transition hover:bg-blue-950/70">
              {columns.map((column) => (
                <td key={column.key} className="whitespace-nowrap px-4 py-3 text-blue-50/85">
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
              {actions && <td className="px-4 py-3 text-right">{actions(row)}</td>}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td className="px-4 py-8 text-center text-blue-200/60" colSpan={columns.length + (actions ? 1 : 0)}>
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;

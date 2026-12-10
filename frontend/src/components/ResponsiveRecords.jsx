const headers = 'sr-only lg:not-sr-only lg:table-header-group lg:bg-sage lg:text-forest'
const rowStyle = 'grid min-w-0 rounded-xl border border-ink/10 lg:table-row lg:rounded-none lg:border-0 lg:border-t'

export default function ResponsiveRecords({ columns, rows, rowKey, renderCell }) {
  return (
    <table role="table" className="block w-full text-left text-sm lg:table lg:table-fixed">
      <thead role="rowgroup" className={headers}>
        <tr role="row">
          {columns.map(({ key, label }) => <th key={key} scope="col" className="p-3 [overflow-wrap:anywhere]">{label}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup" className="grid gap-4 lg:table-row-group">
        {rows.map((row, index) => <tr role="row" key={rowKey(row, index)} className={rowStyle}>
          {columns.map(({ key, label }, column) => <td role="cell" key={key} className="block min-w-0 border-b border-ink/10 px-4 py-2.5 [overflow-wrap:anywhere] last:border-b-0 lg:table-cell lg:border-0 lg:p-3 lg:align-top">
            <span aria-hidden="true" className="block text-xs font-semibold text-forest lg:hidden">{label}</span>
            {renderCell(row, key, column)}
          </td>)}
        </tr>)}
      </tbody>
    </table>
  )
}

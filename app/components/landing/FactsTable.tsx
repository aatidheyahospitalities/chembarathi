import type { ReactNode } from 'react';

const cell =
  'py-(--spacing-padding-5x)! pr-(--spacing-padding-6x)! align-top text-left text-lg-regular';
const row = 'border-t! border-(--border-color-muted)!';

/** Two columns: what it is, and the answer. */
export function FactsTable({
  caption,
  rows,
}: Readonly<{ caption: string; rows: [string, ReactNode][] }>) {
  return (
    <table className="w-full max-w-[974px] border-collapse">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className={row}>
            <th
              scope="row"
              className={`${cell} w-[34%] xs:!w-[42%] text-(--typography-color-primary-100)`}
            >
              {label}
            </th>
            <td className={`${cell} text-(--typography-color-secondary-100)`}>
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * A table with a header row. On phones each row becomes a small block with the
 * column names beside the values, so nothing is off to the side.
 */
export function DataTable({
  caption,
  head,
  rows,
  note,
}: Readonly<{
  caption: string;
  head: string[];
  rows: ReactNode[][];
  note?: ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-(--spacing-padding-5x)">
      <table className="w-full border-collapse sm:!block">
        <caption className="sr-only">{caption}</caption>
        <thead className="sm:!hidden">
          <tr>
            {head.map(label => (
              <th
                key={label}
                scope="col"
                className={`${cell} text-(--typography-color-primary-100)`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="sm:!block">
          {rows.map((cells, index) => (
            <tr key={index} className={`${row} sm:!block sm:!py-4`}>
              {cells.map((value, column) =>
                column === 0 ? (
                  <th
                    key={column}
                    scope="row"
                    className={`${cell} text-(--typography-color-secondary-100) sm:!block sm:!py-1`}
                  >
                    {value}
                  </th>
                ) : (
                  <td
                    key={column}
                    data-label={head[column]}
                    className={`${cell} text-(--typography-color-secondary-800) sm:!flex sm:!gap-4 sm:!py-1 sm:!pr-0 sm:before:w-[36%] sm:before:shrink-0 sm:before:text-(--typography-color-primary-100) sm:before:content-[attr(data-label)] ${
                      value ? '' : 'sm:!hidden'
                    }`}
                  >
                    <span>{value}</span>
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="text-lg-regular max-w-[974px] text-(--typography-color-primary-100)">
          {note}
        </p>
      )}
    </div>
  );
}

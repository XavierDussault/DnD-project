export function createDescriptionTable(
  header: (string | number)[],
  rows: (string | number)[][],
) {
  return `<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'>
    ${createTableHeader(header)} ${createTableBody(rows)}
    </table></div>`;
}

function createTableHeader(header: (string | number)[]) {
  return `<thead className='border-b-2 border-b-slate-300 '>
    <tr className='h-11.25'>
    ${header.map((data) => createTableHeadData(data)).join("")}
    </tr>
    </thead>`;
}

function createTableHeadData(data: string | number) {
  return `<th className='py-3 px-5 border border-b-slate-300'>${data}</th>`;
}

function createTableBody(rows: (string | number)[][]) {
  return `<tbody>${rows
    .map(
      (row) =>
        `<tr className='h-11.25'>${row
          .map((data) => createTableData(data))
          .join("")}</tr>`,
    )
    .join("")}</tbody>`;
}

function createTableData(data: string | number) {
  return `<td className='py-1 px-5 text-center border border-b-slate-300'>${data}</td>`;
}

export function createUnorderedListDescription(items: string[]) {
  return `<ul className='list-disc my-2.5 ml-5'>${items
    .map((item) => `<li>${item}</li>`)
    .join("")}</ul>`;
}

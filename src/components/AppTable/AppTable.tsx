import React from 'react';
import './AppTable.css';

export type AppTableColor = 'primary' | 'secondary' | 'green' | 'red' | 'yellow' | 'black';

export interface AppTableColumn<RowType = any> {
  /** Заголовок колонки (если не задан renderHeader) */
  label?: string;
  /** Путь до значения (user.name, doctor.clinic.name) */
  field?: string;
  /** Тип данных для автоформатирования */
  type?: 'text' | 'number' | 'date' | 'datetime' | 'boolean';
  /** Функция получения сырого значения (применяется до форматирования) */
  value?: (row: RowType, index: number) => any;
  /** Кастомный рендер ячейки (имеет приоритет над value / field) */
  render?: (row: RowType, index: number) => React.ReactNode;
  /** Кастомный рендер заголовка */
  renderHeader?: () => React.ReactNode;
  /** Явная ширина */
  width?: number | string;
  /** Выравнивание содержимого */
  align?: 'left' | 'center' | 'right';
  /** Доп. класс для TD */
  className?: string;
  /** Доп. класс для TH */
  headerClassName?: string;
}

export interface AppTableProps<RowType = any> {
  columns: AppTableColumn<RowType>[];
  rows: RowType[];
  bordered?: boolean;
  zebra?: boolean;
  color?: AppTableColor;
  className?: string;
  style?: React.CSSProperties;
  /** Placeholder, когда нет данных */
  emptyPlaceholder?: React.ReactNode;
  /** Липкий header */
  stickyHeader?: boolean;
  /** Компактные отступы */
  compact?: boolean;
  /** Клик по строке */
  onRowClick?: (row: RowType, index: number) => void;
  /** Ключ строки */
  getRowKey?: (row: RowType, index: number) => React.Key;
}

// --- helpers ---
const getByPath = (obj: any, path?: string): any => {
  if (!obj || !path) return undefined;
  return path.split('.').reduce((acc: any, key) => (acc == null ? undefined : acc[key]), obj);
};

const formatValue = (val: any, type: AppTableColumn['type']): React.ReactNode => {
  if (val == null) return '';
  switch (type) {
    case 'number':
      return typeof val === 'number' ? val : Number(val) || '';
    case 'date': {
      const d = new Date(val);
      return isNaN(d.getTime()) ? '' : d.toLocaleDateString();
    }
    case 'datetime': {
      const d = new Date(val);
      return isNaN(d.getTime()) ? '' : d.toLocaleString();
    }
    case 'boolean':
      return val ? '✓' : '—';
    default:
      return String(val);
  }
};

export const AppTable = <RowType,>(props: AppTableProps<RowType>) => {
  const {
    columns,
    rows,
    bordered = false,
    zebra = false,
    color = 'black',
    className = '',
    style,
    emptyPlaceholder = <span style={{ opacity: .6 }}>Нет данных</span>,
    stickyHeader = false,
    compact = false,
    onRowClick,
    getRowKey,
  } = props;

  const tableClass = [
    'app-table',
    bordered && 'app-table--bordered',
    zebra && 'app-table--zebra',
    compact && 'app-table--compact',
    color && `app-table--color-${color}`,
    onRowClick && 'app-table--clickable',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="app-table__wrapper" style={style}>
      <table className={tableClass} role="table">
        <thead>
          <tr>
            {columns.map((col, ci) => {
              const thClass = [
                'app-table__th',
                col.align && `is-align-${col.align}`,
                col.headerClassName,
                stickyHeader && 'is-sticky'
              ].filter(Boolean).join(' ');
              const widthStyle: React.CSSProperties = col.width != null ? { width: typeof col.width === 'number' ? `${col.width}px` : col.width } : {};
              return (
                <th key={ci} className={thClass} style={widthStyle} scope="col" role="columnheader">
                  {col.renderHeader ? col.renderHeader() : col.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr className="app-table__row app-table__row--empty">
              <td className="app-table__cell" colSpan={columns.length}>{emptyPlaceholder}</td>
            </tr>
          )}
          {rows.map((row, ri) => {
            const key = getRowKey ? getRowKey(row, ri) : (ri as React.Key);
            const rowClass = [
              'app-table__row',
              onRowClick && 'is-clickable'
            ].filter(Boolean).join(' ');
            const handleClick = onRowClick ? () => onRowClick(row, ri) : undefined;
            return (
              <tr key={key} className={rowClass} role="row" onClick={handleClick}>
                {columns.map((col, ci) => {
                  const tdClass = [
                    'app-table__cell',
                    col.align && `is-align-${col.align}`,
                    col.className
                  ].filter(Boolean).join(' ');

                  let content: React.ReactNode;
                  if (col.render) content = col.render(row, ri);
                  else if (col.value) content = formatValue(col.value(row, ri), col.type || 'text');
                  else if (col.field) content = formatValue(getByPath(row, col.field), col.type || 'text');
                  else content = '';

                  return (
                    <td key={ci} className={tdClass} role="cell">{content}</td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AppTable;

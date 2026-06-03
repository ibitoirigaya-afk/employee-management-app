import type {
  EmployeeSortKey,
  SortOrder,
} from '../types/Employee'
import {
  DEPARTMENTS,
  STATUSES,
} from '../constants/employeeConstants'
import {
  getSortKeyLabel,
  getSortOrderLabel,
} from '../utils/employeeDisplay'

type Props = {
  searchText: string
  selectedDepartment: string
  selectedStatus: string
  sortKey: EmployeeSortKey
  sortOrder: SortOrder
  onChangeSearchText: (value: string) => void
  onChangeSelectedDepartment: (value: string) => void
  onChangeSelectedStatus: (value: string) => void
  onChangeSortKey: (value: EmployeeSortKey) => void
  onChangeSortOrder: (value: SortOrder) => void
  onResetFilters: () => void
}

export default function EmployeeFilter({
  searchText,
  selectedDepartment,
  selectedStatus,
  sortKey,
  sortOrder,
  onChangeSearchText,
  onChangeSelectedDepartment,
  onChangeSelectedStatus,
  onChangeSortKey,
  onChangeSortOrder,
  onResetFilters,
}: Props) {
  return (
    <>
      <div className="form-row">
        <label className="filter-field">
          <span>キーワード検索</span>
          <input
            type="text"
            placeholder="社員番号・名前・部署・役職・メールで検索"
            value={searchText}
            onChange={(event) => onChangeSearchText(event.target.value)}
          />
        </label>

        <label className="filter-field">
          <span>部署</span>
          <select
            value={selectedDepartment}
            onChange={(event) => onChangeSelectedDepartment(event.target.value)}
          >
            <option value="すべて">すべて</option>

            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>ステータス</span>
          <select
            value={selectedStatus}
            onChange={(event) => onChangeSelectedStatus(event.target.value)}
          >
            <option value="すべて">すべて</option>

            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>並び替え</span>
          <select
            value={sortKey}
            onChange={(event) =>
              onChangeSortKey(event.target.value as EmployeeSortKey)
            }
          >
            <option value="id">ID順</option>
            <option value="employeeNumber">社員番号順</option>
            <option value="name">名前順</option>
            <option value="department">部署順</option>
            <option value="position">役職順</option>
            <option value="status">ステータス順</option>
          </select>
        </label>

        <label className="filter-field">
          <span>並び順</span>
          <select
            value={sortOrder}
            onChange={(event) =>
              onChangeSortOrder(event.target.value as SortOrder)
            }
          >
            <option value="asc">昇順</option>
            <option value="desc">降順</option>
          </select>
        </label>

        <div className="filter-actions">
          <button className="button-secondary" onClick={onResetFilters}>
            検索条件をリセット
          </button>
        </div>
      </div>

      <div className="condition-summary">
        現在の表示条件：
        キーワード：{searchText === '' ? 'なし' : searchText} / 
        部署：{selectedDepartment} / 
        ステータス：{selectedStatus} / 
        並び替え：{getSortKeyLabel(sortKey)} / 
        並び順：{getSortOrderLabel(sortOrder)}
      </div>
    </>
  )
}
import type {
  Employee,
  EmployeeSortKey,
  SortOrder,
} from '../types/Employee'
import EmployeeSummary from './EmployeeSummary'
import EmployeeFilter from './EmployeeFilter'
import EmployeeTable from './EmployeeTable'
import EmployeeDetail from './EmployeeDetail'

type Props = {
  employees: Employee[]
  filteredEmployees: Employee[]
  selectedEmployee: Employee | undefined
  editingEmployeeId: number | null
  selectedEmployeeId: number | null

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

  onResetEmployees: () => void
  onToggleDetailEmployee: (id: number) => void
  onToggleEditEmployee: (employee: Employee) => void
  onDeleteEmployee: (id: number) => void
  onEditEmployee: (employee: Employee) => void
  onCloseDetail: () => void
}

export default function EmployeeListSection({
  employees,
  filteredEmployees,
  selectedEmployee,
  editingEmployeeId,
  selectedEmployeeId,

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

  onResetEmployees,
  onToggleDetailEmployee,
  onToggleEditEmployee,
  onDeleteEmployee,
  onEditEmployee,
  onCloseDetail,
}: Props) {
  return (
    <section>
      <h2>社員一覧</h2>

      <p className="section-description">
        登録済みの社員を検索・絞り込み・並び替えできます。
      </p>

      <EmployeeSummary employees={employees} />

      <EmployeeFilter
        searchText={searchText}
        selectedDepartment={selectedDepartment}
        selectedStatus={selectedStatus}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onChangeSearchText={onChangeSearchText}
        onChangeSelectedDepartment={onChangeSelectedDepartment}
        onChangeSelectedStatus={onChangeSelectedStatus}
        onChangeSortKey={onChangeSortKey}
        onChangeSortOrder={onChangeSortOrder}
        onResetFilters={onResetFilters}
      />

      <p>
        表示中：{filteredEmployees.length}件 / 全体：{employees.length}件
      </p>

      <button
        className="button-danger"
        onClick={onResetEmployees}
        disabled={editingEmployeeId !== null}
      >
        社員データを初期化
      </button>

      <EmployeeTable
        employees={filteredEmployees}
        editingEmployeeId={editingEmployeeId}
        selectedEmployeeId={selectedEmployeeId}
        onToggleDetailEmployee={onToggleDetailEmployee}
        onToggleEditEmployee={onToggleEditEmployee}
        onDeleteEmployee={onDeleteEmployee}
      />

      <EmployeeDetail
        employee={selectedEmployee}
        onEditEmployee={onEditEmployee}
        onClose={onCloseDetail}
      />
    </section>
  )
}
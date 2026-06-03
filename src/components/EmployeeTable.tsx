import type { Employee } from '../types/Employee'
import { getStatusClassName } from '../utils/employeeDisplay'

type Props = {
  employees: Employee[]
  editingEmployeeId: number | null
  selectedEmployeeId: number | null
  onToggleDetailEmployee: (id: number) => void
  onToggleEditEmployee: (employee: Employee) => void
  onDeleteEmployee: (id: number) => void
}

export default function EmployeeTable({
  employees,
  editingEmployeeId,
  selectedEmployeeId,
  onToggleDetailEmployee,
  onToggleEditEmployee,
  onDeleteEmployee,
}: Props) {
  return (
    <div className="table-wrapper">
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>ID</th>
            <th>社員番号</th>
            <th>名前</th>
            <th>部署</th>
            <th>役職</th>
            <th>メール</th>
            <th>ステータス</th>
            <th>操作</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={8} className="empty-message">
                該当する社員がいません
              </td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr
                key={employee.id}
                className={
                  editingEmployeeId === employee.id
                    ? 'editing-row'
                    : selectedEmployeeId === employee.id
                      ? 'selected-row'
                      : ''
                }
              >
                <td>{employee.id}</td>
                <td>{employee.employeeNumber}</td>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.position}</td>
                <td>{employee.email}</td>
                <td>
                  <span className={getStatusClassName(employee.status)}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="button-detail"
                      onClick={() => onToggleDetailEmployee(employee.id)}
                      disabled={editingEmployeeId !== null}
                    >
                      {selectedEmployeeId === employee.id ? '閉じる' : '詳細'}
                    </button>

                    <button
                      className="button-secondary"
                      onClick={() => onToggleEditEmployee(employee)}
                    >
                      {editingEmployeeId === employee.id ? '編集中' : '編集'}
                    </button>

                    <button
                      className="button-danger"
                      onClick={() => onDeleteEmployee(employee.id)}
                      disabled={editingEmployeeId === employee.id}
                    >
                      削除
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
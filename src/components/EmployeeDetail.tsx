import type { Employee } from '../types/Employee'
import { getStatusClassName } from '../utils/employeeDisplay'

type Props = {
  employee: Employee | undefined
  onEditEmployee: (employee: Employee) => void
  onClose: () => void
}

export default function EmployeeDetail({
  employee,
  onEditEmployee,
  onClose,
}: Props) {
  if (employee === undefined) {
    return null
  }

  return (
    <section className="detail-card">
      <h2>{employee.name} の詳細</h2>

      <div className="detail-list">
        <div>
          <span>ID</span>
          <strong>{employee.id}</strong>
        </div>

        <div>
          <span>社員番号</span>
          <strong>{employee.employeeNumber}</strong>
        </div>

        <div>
          <span>名前</span>
          <strong>{employee.name}</strong>
        </div>

        <div>
          <span>部署</span>
          <strong>{employee.department}</strong>
        </div>

        <div>
          <span>役職</span>
          <strong>{employee.position}</strong>
        </div>

        <div>
          <span>メール</span>
          <strong>{employee.email}</strong>
        </div>

        <div>
          <span>ステータス</span>
          <strong>
            <span className={getStatusClassName(employee.status)}>
              {employee.status}
            </span>
          </strong>
        </div>
      </div>

      <div className="action-buttons">
        <button
          className="button-secondary"
          onClick={() => onEditEmployee(employee)}
        >
          この社員を編集
        </button>

        <button className="button-secondary" onClick={onClose}>
          詳細を閉じる
        </button>
      </div>
    </section>
  )
}
import type { Employee } from '../types/Employee'
import {
  DEPARTMENTS,
  STATUSES,
} from '../constants/employeeConstants'
import {
  getStatusCount,
  getDepartmentCount,
} from '../utils/employeeSummary'

type Props = {
  employees: Employee[]
}

export default function EmployeeSummary({ employees }: Props) {
  return (
    <>
      <div className="summary-row">
        {STATUSES.map((status) => (
          <div key={status} className="summary-card">
            <span className="summary-label">{status}</span>
            <strong className="summary-count">
              {getStatusCount(employees, status)}人
            </strong>
          </div>
        ))}
      </div>

      <div className="summary-row">
        {DEPARTMENTS.map((department) => (
          <div key={department} className="summary-card">
            <span className="summary-label">{department}</span>
            <strong className="summary-count">
              {getDepartmentCount(employees, department)}人
            </strong>
          </div>
        ))}
      </div>
    </>
  )
}
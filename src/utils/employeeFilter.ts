import type {
  Employee,
  EmployeeSortKey,
  SortOrder,
} from '../types/Employee'
import {
  POSITION_ORDER,
  STATUS_ORDER,
} from '../constants/employeeConstants'

type GetFilteredEmployeesParams = {
  employees: Employee[]
  searchText: string
  selectedDepartment: string
  selectedStatus: string
  sortKey: EmployeeSortKey
  sortOrder: SortOrder
}

export const getFilteredEmployees = ({
  employees,
  searchText,
  selectedDepartment,
  selectedStatus,
  sortKey,
  sortOrder,
}: GetFilteredEmployeesParams) => {
  return employees
    .filter((employee) => {
      const matchesSearchText =
        employee.employeeNumber?.includes(searchText) ||
        employee.name.includes(searchText) ||
        employee.department.includes(searchText) ||
        employee.position.includes(searchText) ||
        employee.email.includes(searchText)

      const matchesDepartment =
        selectedDepartment === 'すべて' ||
        employee.department === selectedDepartment

      const matchesStatus =
        selectedStatus === 'すべて' ||
        employee.status === selectedStatus

      return matchesSearchText && matchesDepartment && matchesStatus
    })
    .sort((a, b) => {
      let result = 0

      if (sortKey === 'id') {
        result = a.id - b.id
      } else if (sortKey === 'employeeNumber') {
        result = a.employeeNumber.localeCompare(b.employeeNumber)
      } else if (sortKey === 'name') {
        result = a.name.localeCompare(b.name)
      } else if (sortKey === 'department') {
        result = a.department.localeCompare(b.department)
      } else if (sortKey === 'position') {
        result =
          POSITION_ORDER.indexOf(a.position) -
          POSITION_ORDER.indexOf(b.position)
      } else {
        result =
          STATUS_ORDER.indexOf(a.status) -
          STATUS_ORDER.indexOf(b.status)
      }

      if (sortOrder === 'desc') {
        return result * -1
      }

      return result
    })
}
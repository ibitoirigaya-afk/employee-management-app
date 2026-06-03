import type { Employee } from '../types/Employee'

export const getStatusCount = (
  employees: Employee[],
  status: string,
) => {
  return employees.filter((employee) => employee.status === status).length
}

export const getDepartmentCount = (
  employees: Employee[],
  department: string,
) => {
  return employees.filter(
    (employee) => employee.department === department,
  ).length
}
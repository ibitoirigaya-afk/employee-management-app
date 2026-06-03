import type { Employee } from '../types/Employee'
import { STORAGE_KEY } from '../constants/employeeConstants'
import { initialEmployees } from '../data/initialEmployees'

export const loadEmployees = () => {
  const savedEmployees = localStorage.getItem(STORAGE_KEY)

  if (savedEmployees === null) {
    return initialEmployees
  }

  const parsedEmployees = JSON.parse(savedEmployees) as Employee[]

  return parsedEmployees.map((employee) => ({
    ...employee,
    employeeNumber: employee.employeeNumber ?? '',
    status: employee.status ?? '在職中',
  }))
}

export const saveEmployees = (employees: Employee[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}
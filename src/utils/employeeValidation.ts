import type { Employee } from '../types/Employee'

export const isValidEmployeeNumber = (employeeNumber: string) => {
  return /^EMP\d{3}$/.test(employeeNumber)
}

export const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const isDuplicateEmployeeNumber = (
  employees: Employee[],
  employeeNumber: string,
) => {
  return employees.some(
    (employee) => employee.employeeNumber === employeeNumber,
  )
}

export const isDuplicateEmployeeNumberForUpdate = (
  employees: Employee[],
  employeeNumber: string,
  editingId: number,
) => {
  return employees.some(
    (employee) =>
      employee.employeeNumber === employeeNumber &&
      employee.id !== editingId,
  )
}

export const isDuplicateEmail = (
  employees: Employee[],
  email: string,
) => {
  return employees.some((employee) => employee.email === email)
}

export const isDuplicateEmailForUpdate = (
  employees: Employee[],
  email: string,
  editingId: number,
) => {
  return employees.some(
    (employee) => employee.email === email && employee.id !== editingId,
  )
}
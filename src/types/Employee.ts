export type Employee = {
  id: number
  employeeNumber: string
  name: string
  department: string
  position: string
  email: string
  status: string
}

export type EmployeeSortKey =
  | 'id'
  | 'employeeNumber'
  | 'name'
  | 'department'
  | 'position'
  | 'status'

export type SortOrder = 'asc' | 'desc'

export type EmployeeFormValues = {
  employeeNumber: string
  name: string
  department: string
  position: string
  email: string
  status: string
}
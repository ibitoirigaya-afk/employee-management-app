import type { EmployeeFormValues } from '../types/Employee'

export const STORAGE_KEY = 'employees'

export const DEPARTMENTS = ['開発部', '営業部', '人事部']

export const POSITIONS = ['メンバー', 'リーダー', 'マネージャー']

export const POSITION_ORDER = ['メンバー', 'リーダー', 'マネージャー']

export const STATUSES = ['在職中', '休職中', '退職済み']

export const STATUS_ORDER = ['在職中', '休職中', '退職済み']

export const initialEmployeeFormValues: EmployeeFormValues = {
  employeeNumber: '',
  name: '',
  department: '',
  position: '',
  email: '',
  status: '',
}
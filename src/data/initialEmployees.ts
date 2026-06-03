import type { Employee } from '../types/Employee'

export const initialEmployees: Employee[] = [
  {
    id: 1,
    employeeNumber: 'EMP001',
    name: '田中 太郎',
    department: '開発部',
    position: 'メンバー',
    email: 'tanaka@example.com',
    status: '在職中',
  },
  {
    id: 2,
    employeeNumber: 'EMP002',
    name: '佐藤 花子',
    department: '営業部',
    position: 'リーダー',
    email: 'sato@example.com',
    status: '在職中',
  },
  {
    id: 3,
    employeeNumber: 'EMP003',
    name: '鈴木 一郎',
    department: '人事部',
    position: 'マネージャー',
    email: 'suzuki@example.com',
    status: '休職中',
  },
]
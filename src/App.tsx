import { useEffect, useState } from 'react'
import type {
  Employee,
  EmployeeSortKey,
  SortOrder,
  EmployeeFormValues,
} from './types/Employee'
import { initialEmployees } from './data/initialEmployees'
import {
  isValidEmployeeNumber,
  isValidEmail,
  isDuplicateEmployeeNumber,
  isDuplicateEmployeeNumberForUpdate,
  isDuplicateEmail,
  isDuplicateEmailForUpdate,
} from './utils/employeeValidation'
import {
  loadEmployees,
  saveEmployees,
} from './utils/employeeStorage'
import { getFilteredEmployees } from './utils/employeeFilter'
import MessageArea from './components/MessageArea'
import AppHeader from './components/AppHeader'
import EmployeeForm from './components/EmployeeForm'
import EmployeeListSection from './components/EmployeeListSection'
import { initialEmployeeFormValues } from './constants/employeeConstants'
import './App.css'

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(loadEmployees)

  const [formValues, setFormValues] =
  useState<EmployeeFormValues>(initialEmployeeFormValues)

  const [editingEmployeeId, setEditingEmployeeId] = useState<number | null>(null)

  const [searchText, setSearchText] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('すべて')
  const [selectedStatus, setSelectedStatus] = useState('すべて')
  const [sortKey, setSortKey] = useState<EmployeeSortKey>('id')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null)

  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const filteredEmployees = getFilteredEmployees({
  employees,
  searchText,
  selectedDepartment,
  selectedStatus,
  sortKey,
  sortOrder,
})

const selectedEmployee = employees.find(
  (employee) => employee.id === selectedEmployeeId,
)

useEffect(() => {
  if (selectedEmployeeId === null) {
    return
  }

  const isSelectedEmployeeVisible = filteredEmployees.some(
    (employee) => employee.id === selectedEmployeeId,
  )

  if (!isSelectedEmployeeVisible) {
    setSelectedEmployeeId(null)
  }
}, [filteredEmployees, selectedEmployeeId])

useEffect(() => {
  if (editingEmployeeId === null) {
    return
  }

  const isEditingEmployeeVisible = filteredEmployees.some(
    (employee) => employee.id === editingEmployeeId,
  )

  if (!isEditingEmployeeVisible) {
    resetForm()
  }
}, [filteredEmployees, editingEmployeeId])

useEffect(() => {
  saveEmployees(employees)
}, [employees])

useEffect(() => {
  if (message === '') {
    return
  }

  const timerId = setTimeout(() => {
    setMessage('')
  }, 3000)

  return () => {
    clearTimeout(timerId)
  }
}, [message])

useEffect(() => {
  if (errorMessage === '') {
    return
  }

  const timerId = setTimeout(() => {
  }, 3000)

  return () => {
    clearTimeout(timerId)
  }
}, [errorMessage])

  const handleAddEmployee = () => {
  const trimmedEmployeeNumber = formValues.employeeNumber.trim()
const trimmedName = formValues.name.trim()
const trimmedEmail = formValues.email.trim()

  if (
    trimmedEmployeeNumber === '' ||
    trimmedName === '' ||
    trimmedEmail === '' ||
    formValues.department === '' ||
formValues.position === '' ||
formValues.status === ''
  ) {
setErrorMessage('すべて入力してください')
setMessage('')
    return
  }

if (!isValidEmployeeNumber(trimmedEmployeeNumber)) {
  setErrorMessage('社員番号は EMP001 のような形式で入力してください')
  setMessage('')
  return
}

if (isDuplicateEmployeeNumber(employees, trimmedEmployeeNumber)) {
  showErrorMessage('同じ社員番号の社員がすでに登録されています')
  return
}

if (!isValidEmail(trimmedEmail)) {
  setErrorMessage('メールアドレスの形式が正しくありません')
  setMessage('')
  return
}

if (isDuplicateEmail(employees, trimmedEmail)) {
  showErrorMessage('同じメールアドレスの社員がすでに登録されています')
  return
}

    const newEmployee: Employee = {
  id: Date.now(),
  employeeNumber: trimmedEmployeeNumber,
  name: trimmedName,
  department: formValues.department,
  position: formValues.position,
  email: trimmedEmail,
  status: formValues.status,
}

    setEmployees([...employees, newEmployee])

    resetForm()
    setMessage('社員を登録しました')
  }

  const handleResetFilters = () => {
  setSearchText('')
  setSelectedDepartment('すべて')
  setSelectedStatus('すべて')
  setSortKey('id')
  setSortOrder('asc')
}

const resetForm = () => {
  setEditingEmployeeId(null)

  setFormValues(initialEmployeeFormValues)
}

const showSuccessMessage = (text: string) => {
  setMessage(text)
}

const showErrorMessage = (text: string) => {
  setErrorMessage(text)
  setMessage('')
}

const handleChangeFormValue = (
  key: keyof EmployeeFormValues,
  value: string,
) => {
  setFormValues({
    ...formValues,
    [key]: value,
  })

  setErrorMessage('')
}

const handleResetEmployees = () => {
  const isConfirmed = confirm('社員データを初期状態に戻しますか？')

  if (!isConfirmed) {
    return
  }

  setEmployees(initialEmployees)
  resetForm()
  handleResetFilters()
  setMessage('社員データを初期状態に戻しました')
}

  const handleDeleteEmployee = (id: number) => {
  const deleteTargetEmployee = employees.find(
    (employee) => employee.id === id,
  )

  if (deleteTargetEmployee === undefined) {
    showErrorMessage('削除対象の社員が見つかりません')
    return
  }

  const isConfirmed = confirm(
    `${deleteTargetEmployee.name}さんを削除しますか？`,
  )

  if (!isConfirmed) {
    return
  }

  setEmployees(employees.filter((employee) => employee.id !== id))
  showSuccessMessage(`${deleteTargetEmployee.name}さんを削除しました`)

  if (selectedEmployeeId === id) {
    setSelectedEmployeeId(null)
  }

  if (editingEmployeeId === id) {
    resetForm()
  }
}

const handleToggleDetailEmployee = (id: number) => {
  if (selectedEmployeeId === id) {
    setSelectedEmployeeId(null)
    return
  }

  setSelectedEmployeeId(id)
}

const handleToggleEditEmployee = (employee: Employee) => {
  if (editingEmployeeId === employee.id) {
    resetForm()
    return
  }

  handleStartEditEmployee(employee)
}

const handleStartEditEmployee = (employee: Employee) => {
  setEditingEmployeeId(employee.id)
  setSelectedEmployeeId(null)

  setFormValues({
    employeeNumber: employee.employeeNumber,
    name: employee.name,
    department: employee.department,
    position: employee.position,
    email: employee.email,
    status: employee.status,
  })
}

const handleUpdateEmployee = () => {
  if (editingEmployeeId === null) {
    return
  }

  const trimmedEmployeeNumber = formValues.employeeNumber.trim()
const trimmedName = formValues.name.trim()
const trimmedEmail = formValues.email.trim()

  if (
    trimmedEmployeeNumber === '' ||
    trimmedName === '' ||
    trimmedEmail === '' ||
    formValues.department === '' ||
    formValues.position === '' ||
    formValues.status === ''
  ) {
    setErrorMessage('すべて入力してください')
    return
  }

if (!isValidEmployeeNumber(trimmedEmployeeNumber)) {
  setErrorMessage('社員番号は EMP001 のような形式で入力してください')
  return
}

if (
  isDuplicateEmployeeNumberForUpdate(
    employees,
    trimmedEmployeeNumber,
    editingEmployeeId,
  )
) {
  showErrorMessage('同じ社員番号の社員がすでに登録されています')
  return
}

if (!isValidEmail(trimmedEmail)) {
  setErrorMessage('メールアドレスの形式が正しくありません')
  return
}

if (isDuplicateEmailForUpdate(employees, trimmedEmail, editingEmployeeId)) {
  showErrorMessage('同じメールアドレスの社員がすでに登録されています')
  return
}

  setEmployees(
    employees.map((employee) => {
      if (employee.id === editingEmployeeId) {
        return {
          ...employee,
          employeeNumber: trimmedEmployeeNumber,
          name: trimmedName,
          email: trimmedEmail,
          department: formValues.department,
position: formValues.position,
status: formValues.status,
        }
      }

      return employee
    }),
  )

  resetForm()
  setMessage('社員情報を更新しました')
}

  return (
    <main>
      <AppHeader />

<MessageArea message={message} errorMessage={errorMessage} />

<EmployeeForm
  editingEmployeeId={editingEmployeeId}
  formValues={formValues}
  onChangeFormValue={handleChangeFormValue}
  onAddEmployee={handleAddEmployee}
  onUpdateEmployee={handleUpdateEmployee}
  onCancel={resetForm}
/>

      <EmployeeListSection
  employees={employees}
  filteredEmployees={filteredEmployees}
  selectedEmployee={selectedEmployee}
  editingEmployeeId={editingEmployeeId}
  selectedEmployeeId={selectedEmployeeId}
  searchText={searchText}
  selectedDepartment={selectedDepartment}
  selectedStatus={selectedStatus}
  sortKey={sortKey}
  sortOrder={sortOrder}
  onChangeSearchText={setSearchText}
  onChangeSelectedDepartment={setSelectedDepartment}
  onChangeSelectedStatus={setSelectedStatus}
  onChangeSortKey={setSortKey}
  onChangeSortOrder={setSortOrder}
  onResetFilters={handleResetFilters}
  onResetEmployees={handleResetEmployees}
  onToggleDetailEmployee={handleToggleDetailEmployee}
  onToggleEditEmployee={handleToggleEditEmployee}
  onDeleteEmployee={handleDeleteEmployee}
  onEditEmployee={handleStartEditEmployee}
  onCloseDetail={() => setSelectedEmployeeId(null)}
/>
    </main>
  )
}
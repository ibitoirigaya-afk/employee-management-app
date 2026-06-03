import { useEffect, useState } from 'react'
import type {
  Employee,
  EmployeeSortKey,
  SortOrder,
  EmployeeFormValues,
} from './types/Employee'
import {
  DEPARTMENTS,
  POSITIONS,
  POSITION_ORDER,
  STATUSES,
  STATUS_ORDER,
} from './constants/employeeConstants'
import { initialEmployees } from './data/initialEmployees'
import {
  isValidEmployeeNumber,
  isValidEmail,
  isDuplicateEmployeeNumber,
  isDuplicateEmployeeNumberForUpdate,
  isDuplicateEmail,
  isDuplicateEmailForUpdate,
} from './utils/employeeValidation'
import { getStatusClassName } from './utils/employeeDisplay'
import {
  getStatusCount,
  getDepartmentCount,
} from './utils/employeeSummary'
import {
  loadEmployees,
  saveEmployees,
} from './utils/employeeStorage'
import MessageArea from './components/MessageArea'
import AppHeader from './components/AppHeader'
import EmployeeForm from './components/EmployeeForm'
import EmployeeFilter from './components/EmployeeFilter'
import './App.css'

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(loadEmployees)

  const [formValues, setFormValues] = useState<EmployeeFormValues>({
  employeeNumber: '',
  name: '',
  department: '',
  position: '',
  email: '',
  status: '',
})

  const [editingEmployeeId, setEditingEmployeeId] = useState<number | null>(null)

  const [searchText, setSearchText] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('すべて')
  const [selectedStatus, setSelectedStatus] = useState('すべて')
  const [sortKey, setSortKey] = useState<EmployeeSortKey>('id')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null)

  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const filteredEmployees = employees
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

  setFormValues({
    employeeNumber: '',
    name: '',
    department: '',
    position: '',
    email: '',
    status: '',
  })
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

      <section>
  <h2>社員一覧</h2>

  <p className="section-description">
  登録済みの社員を検索・絞り込み・並び替えできます。
</p>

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
</div>

<EmployeeFilter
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
/>

<p>
  表示中：{filteredEmployees.length}件 / 全体：{employees.length}件
</p>

<button
  className="button-danger"
  onClick={handleResetEmployees}
  disabled={editingEmployeeId !== null}
>
  社員データを初期化
</button>

<div className="table-wrapper">
  <table border={1} cellPadding={8}>
    <thead>
      <tr>
        <th>ID</th>
        <th>社員番号</th>
        <th>名前</th>
        <th>部署</th>
        <th>役職</th>
        <th>メール</th>
        <th>ステータス</th>
        <th>操作</th>
      </tr>
    </thead>

    <tbody>
      {filteredEmployees.length === 0 ? (
        <tr>
          <td colSpan={8} className="empty-message">
            該当する社員がいません
          </td>
        </tr>
      ) : (
        filteredEmployees.map((employee) => (
          <tr
  key={employee.id}
  className={
    editingEmployeeId === employee.id
      ? 'editing-row'
      : selectedEmployeeId === employee.id
        ? 'selected-row'
        : ''
  }
>
            <td>{employee.id}</td>
            <td>{employee.employeeNumber}</td>
            <td>{employee.name}</td>
            <td>{employee.department}</td>
            <td>{employee.position}</td>
            <td>{employee.email}</td>
            <td>
              <span className={getStatusClassName(employee.status)}>
                {employee.status}
              </span>
            </td>
            <td>
  <div className="action-buttons">
    <button
  className="button-detail"
  onClick={() => handleToggleDetailEmployee(employee.id)}
  disabled={editingEmployeeId !== null}
>
  {selectedEmployeeId === employee.id ? '閉じる' : '詳細'}
</button>

    <button
  className="button-secondary"
  onClick={() => handleToggleEditEmployee(employee)}
>
  {editingEmployeeId === employee.id ? '編集中' : '編集'}
</button>

    <button
  className="button-danger"
  onClick={() => handleDeleteEmployee(employee.id)}
  disabled={editingEmployeeId === employee.id}
>
  削除
</button>
  </div>
</td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>

        {selectedEmployee && (
  <section className="detail-card">
    <h2>{selectedEmployee.name} の詳細</h2>

   <div className="detail-list">
  <div>
    <span>ID</span>
    <strong>{selectedEmployee.id}</strong>
  </div>

  <div>
    <span>社員番号</span>
    <strong>{selectedEmployee.employeeNumber}</strong>
  </div>

  <div>
    <span>名前</span>
    <strong>{selectedEmployee.name}</strong>
  </div>

  <div>
    <span>部署</span>
    <strong>{selectedEmployee.department}</strong>
  </div>

  <div>
    <span>役職</span>
    <strong>{selectedEmployee.position}</strong>
  </div>

  <div>
    <span>メール</span>
    <strong>{selectedEmployee.email}</strong>
  </div>

  <div>
  <span>ステータス</span>
  <strong>
    <span className={getStatusClassName(selectedEmployee.status)}>
      {selectedEmployee.status}
    </span>
  </strong>
</div>
</div>

   <div className="action-buttons">
  <button
    className="button-secondary"
    onClick={() => handleStartEditEmployee(selectedEmployee)}
  >
    この社員を編集
  </button>

  <button
    className="button-secondary"
    onClick={() => setSelectedEmployeeId(null)}
  >
    詳細を閉じる
  </button>
</div>
  </section>
)}

      </section>
    </main>
  )
}
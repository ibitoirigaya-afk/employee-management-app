import type { EmployeeFormValues } from '../types/Employee'
import {
  DEPARTMENTS,
  POSITIONS,
  STATUSES,
} from '../constants/employeeConstants'

type Props = {
  editingEmployeeId: number | null
  formValues: EmployeeFormValues
  onChangeFormValue: (
    key: keyof EmployeeFormValues,
    value: string,
  ) => void
  onAddEmployee: () => void
  onUpdateEmployee: () => void
  onCancel: () => void
}

export default function EmployeeForm({
  editingEmployeeId,
  formValues,
  onChangeFormValue,
  onAddEmployee,
  onUpdateEmployee,
  onCancel,
}: Props) {
  return (
    <section>
      <h2>{editingEmployeeId === null ? '社員登録' : '社員編集'}</h2>

      <p className="section-description">
        社員番号、氏名、部署、役職、メールアドレス、ステータスを入力してください。
      </p>

      {editingEmployeeId !== null && (
        <p className="edit-message">
          編集中です。内容を変更して「更新」を押してください。
        </p>
      )}

      <div className="form-row">
        <label className="form-field">
          <span>社員番号</span>
          <input
            type="text"
            placeholder="EMP001"
            value={formValues.employeeNumber}
            onChange={(event) => {
              onChangeFormValue('employeeNumber', event.target.value)
            }}
          />
        </label>

        <label className="form-field">
          <span>名前</span>
          <input
            type="text"
            placeholder="田中 太郎"
            value={formValues.name}
            onChange={(event) => {
              onChangeFormValue('name', event.target.value)
            }}
          />
        </label>

        <label className="form-field">
          <span>部署</span>
          <select
            value={formValues.department}
            onChange={(event) => {
              onChangeFormValue('department', event.target.value)
            }}
          >
            <option value="">部署を選択</option>

            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>役職</span>
          <select
            value={formValues.position}
            onChange={(event) => {
              onChangeFormValue('position', event.target.value)
            }}
          >
            <option value="">役職を選択</option>

            {POSITIONS.map((position) => (
              <option key={position} value={position}>
                {position}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>メール</span>
          <input
            type="email"
            placeholder="tanaka@example.com"
            value={formValues.email}
            onChange={(event) => {
              onChangeFormValue('email', event.target.value)
            }}
          />
        </label>

        <label className="form-field">
          <span>ステータス</span>
          <select
            value={formValues.status}
            onChange={(event) => {
              onChangeFormValue('status', event.target.value)
            }}
          >
            <option value="">ステータスを選択</option>

            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          {editingEmployeeId === null ? (
            <button className="button-primary" onClick={onAddEmployee}>
              登録
            </button>
          ) : (
            <>
              <button className="button-primary" onClick={onUpdateEmployee}>
                更新
              </button>
              <button className="button-secondary" onClick={onCancel}>
                キャンセル
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
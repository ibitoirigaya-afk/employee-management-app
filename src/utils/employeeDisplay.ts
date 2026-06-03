export const getStatusClassName = (status: string) => {
  if (status === '在職中') {
    return 'status-badge status-active'
  }

  if (status === '休職中') {
    return 'status-badge status-leave'
  }

  return 'status-badge status-retired'
}

export const getSortKeyLabel = (sortKey: string) => {
  if (sortKey === 'id') {
    return 'ID順'
  }

  if (sortKey === 'employeeNumber') {
    return '社員番号順'
  }

  if (sortKey === 'name') {
    return '名前順'
  }

  if (sortKey === 'department') {
    return '部署順'
  }

  if (sortKey === 'position') {
    return '役職順'
  }

  return 'ステータス順'
}

export const getSortOrderLabel = (sortOrder: string) => {
  if (sortOrder === 'asc') {
    return '昇順'
  }

  return '降順'
}
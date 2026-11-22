export const isAdmin = (user: any): boolean => {
  return Boolean(user && user.role === 'admin')
}

export const isStaff = (user: any): boolean => {
  return Boolean(user && (user.role === 'admin' || user.role === 'artisan_assistant'))
}

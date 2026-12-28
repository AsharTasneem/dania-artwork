/** Logged-in shop customer (customers collection), as opposed to staff. */
export const isCustomer = (user: any): boolean => {
  return Boolean(user && user.collection === 'customers')
}

export const isAdmin = (user: any): boolean => {
  return Boolean(user && !isCustomer(user) && user.role === 'admin')
}

/**
 * Staff (admin or workshop assistant). Customers can register themselves and log in through
 * the REST API, so a plain `Boolean(user)` check would let them edit the shop.
 */
export const isStaff = (user: any): boolean => {
  return Boolean(
    user && !isCustomer(user) && (user.role === 'admin' || user.role === 'artisan_assistant'),
  )
}

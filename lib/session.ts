import { cookies } from 'next/headers'

export type Role = 'admin' | 'customer'

const COOKIE_NAME = 'boutique_role'

// Passcodes as requested by the owner.
const PASSCODES: Record<string, Role> = {
  '5214': 'admin',
  '2211': 'customer',
}

export function roleForPasscode(passcode: string): Role | null {
  return PASSCODES[passcode.trim()] ?? null
}

export async function getRole(): Promise<Role | null> {
  const store = await cookies()
  const value = store.get(COOKIE_NAME)?.value
  if (value === 'admin' || value === 'customer') return value
  return null
}

export async function setRole(role: Role) {
  const store = await cookies()
  store.set(COOKIE_NAME, role, {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export async function clearRole() {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}

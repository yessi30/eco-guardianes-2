export interface StudentAccount {
  name: string;
  password: string;
}

const STUDENT_ACCOUNTS_STORAGE_KEY = 'eco-guardians-student-accounts';

export function loadStudentAccounts(): StudentAccount[] {
  try {
    const raw = localStorage.getItem(STUDENT_ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StudentAccount[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((account) => typeof account?.name === 'string' && account.name.trim().length > 0)
      .map((account) => ({
        name: account.name.trim(),
        password: typeof account.password === 'string' ? account.password : '',
      }));
  } catch {
    return [];
  }
}

export function saveStudentAccounts(accounts: StudentAccount[]) {
  localStorage.setItem(STUDENT_ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
}

export function registerStudentAccount(name: string, password: string): { ok: boolean; message: string } {
  const normalizedName = name.trim();
  const normalizedPassword = password.trim();

  if (!normalizedName || !normalizedPassword) {
    return { ok: false, message: 'Debes completar nombre y contraseña.' };
  }

  const accounts = loadStudentAccounts();
  const existingIndex = accounts.findIndex((account) => account.name.toLowerCase() === normalizedName.toLowerCase());
  if (existingIndex !== -1) {
    return { ok: false, message: 'Ya existe una cuenta con ese nombre.' };
  }

  saveStudentAccounts([
    ...accounts,
    {
      name: normalizedName,
      password: normalizedPassword,
    },
  ]);

  return { ok: true, message: 'Cuenta creada correctamente.' };
}

export function authenticateStudentAccount(name: string, password: string): boolean {
  const normalizedName = name.trim().toLowerCase();
  const normalizedPassword = password.trim();
  if (!normalizedName || !normalizedPassword) return false;

  const accounts = loadStudentAccounts();
  return accounts.some(
    (account) => account.name.toLowerCase() === normalizedName && account.password === normalizedPassword,
  );
}

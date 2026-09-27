import { AuthUser, StudentProfile } from '../types';
import { INITIAL_STUDENT_PROFILE } from '../data/mockData';

export interface StoredUserAccount extends AuthUser {
  passwordHash: string;
}

const STORAGE_USERS_KEY = 'ascent_registered_users_prototype';
const STORAGE_CURRENT_USER_KEY = 'ascent_current_session_user';

// Web Crypto SHA-256 password hashing (so passwords are never stored in plaintext)
export async function hashPassword(password: string): Promise<string> {
  if (typeof window === 'undefined' || !window.crypto || !window.crypto.subtle) {
    // Basic fallback if crypto.subtle is unavailable
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return 'fallback_' + Math.abs(hash).toString(16);
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Seed default accounts if empty
export async function initializePrototypeUsers(): Promise<StoredUserAccount[]> {
  const existing = localStorage.getItem(STORAGE_USERS_KEY);
  if (existing) {
    try {
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // fallback
    }
  }

  // Pre-seed demo student account
  const defaultPasswordHash = await hashPassword('Password123!');
  const initialUsers: StoredUserAccount[] = [
    {
      id: 'usr-vedanshi-1',
      name: 'Vedanshi Rathod',
      email: 'vedanshi.rathod.aiml@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      passwordHash: defaultPasswordHash,
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-alex-2',
      name: 'Alex Rivera',
      email: 'alex.rivera@university.edu',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      passwordHash: defaultPasswordHash,
      createdAt: new Date().toISOString()
    }
  ];

  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(initialUsers));
  return initialUsers;
}

export function getRegisteredUsers(): StoredUserAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRegisteredUsers(users: StoredUserAccount[]): void {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

export function getActiveSessionUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setActiveSessionUser(user: AuthUser | null): void {
  if (user) {
    localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
  }
}

// User-associated profile storage helpers
export function getUserProfileStorageKey(userId: string): string {
  return `ascent_profile_user_${userId}`;
}

export function loadUserProfileForUser(user: AuthUser): StudentProfile {
  const userKey = getUserProfileStorageKey(user.id);
  const saved = localStorage.getItem(userKey);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // fallback
    }
  }

  // If first time for this user, clone default with their name and email
  const baseProfile = { ...INITIAL_STUDENT_PROFILE };
  baseProfile.name = user.name;
  baseProfile.email = user.email;
  if (user.avatar) {
    baseProfile.avatar = user.avatar;
  }
  localStorage.setItem(userKey, JSON.stringify(baseProfile));
  return baseProfile;
}

export function saveUserProfileForUser(userId: string, profile: StudentProfile): void {
  const userKey = getUserProfileStorageKey(userId);
  localStorage.setItem(userKey, JSON.stringify(profile));
  // also sync general key for backward compatibility
  localStorage.setItem('ascent_student_profile', JSON.stringify(profile));
}

// Validation helpers
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim().toLowerCase());
}

// Auth API operations
export async function loginUser(
  emailInput: string,
  passwordInput: string
): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
  // Simulate natural async network latency (300ms)
  await new Promise(res => setTimeout(res, 300));

  const email = emailInput.trim().toLowerCase();
  const password = passwordInput.trim();

  if (!email || !password) {
    return { success: false, error: 'Please enter both your email address and password.' };
  }

  if (!isValidEmail(email)) {
    return { success: false, error: 'Please enter a valid email address (e.g., student@university.edu).' };
  }

  // Ensure initial accounts exist
  let users = getRegisteredUsers();
  if (users.length === 0) {
    users = await initializePrototypeUsers();
  }

  const matchedUser = users.find(u => u.email.toLowerCase() === email);
  if (!matchedUser) {
    return { 
      success: false, 
      error: 'No account found with this email address. Please check your spelling or sign up below.' 
    };
  }

  const inputHash = await hashPassword(password);
  if (matchedUser.passwordHash !== inputHash) {
    return { 
      success: false, 
      error: 'Incorrect password. Please verify your credentials and try again.' 
    };
  }

  const authUser: AuthUser = {
    id: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
    avatar: matchedUser.avatar,
    createdAt: matchedUser.createdAt
  };

  setActiveSessionUser(authUser);
  return { success: true, user: authUser };
}

export async function signupUser(
  nameInput: string,
  emailInput: string,
  passwordInput: string,
  confirmPasswordInput: string
): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
  // Simulate network latency
  await new Promise(res => setTimeout(res, 350));

  const name = nameInput.trim();
  const email = emailInput.trim().toLowerCase();
  const password = passwordInput.trim();
  const confirmPassword = confirmPasswordInput.trim();

  if (!name || !email || !password || !confirmPassword) {
    return { success: false, error: 'All fields are required. Please fill in all information.' };
  }

  if (name.length < 2) {
    return { success: false, error: 'Please enter your full name (minimum 2 characters).' };
  }

  if (!isValidEmail(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters long.' };
  }

  if (password !== confirmPassword) {
    return { success: false, error: 'Passwords do not match. Please ensure both passwords match.' };
  }

  let users = getRegisteredUsers();
  if (users.length === 0) {
    users = await initializePrototypeUsers();
  }

  const existing = users.find(u => u.email.toLowerCase() === email);
  if (existing) {
    return { 
      success: false, 
      error: 'An account with this email address already exists. Please log in instead.' 
    };
  }

  const passwordHash = await hashPassword(password);
  const newUserId = `usr-${Date.now()}`;
  const defaultAvatar = `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(name)}&backgroundColor=e6e6fa`;

  const newUser: StoredUserAccount = {
    id: newUserId,
    name,
    email,
    avatar: defaultAvatar,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveRegisteredUsers(users);

  const authUser: AuthUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    avatar: newUser.avatar,
    createdAt: newUser.createdAt
  };

  setActiveSessionUser(authUser);
  return { success: true, user: authUser };
}

export async function resetUserPassword(
  emailInput: string,
  newPasswordInput: string
): Promise<{ success: boolean; error?: string }> {
  await new Promise(res => setTimeout(res, 300));
  const email = emailInput.trim().toLowerCase();
  const newPassword = newPasswordInput.trim();

  if (!email || !newPassword) {
    return { success: false, error: 'Please provide both your email and new password.' };
  }

  if (!isValidEmail(email)) {
    return { success: false, error: 'Please provide a valid email address.' };
  }

  if (newPassword.length < 6) {
    return { success: false, error: 'New password must be at least 6 characters long.' };
  }

  let users = getRegisteredUsers();
  if (users.length === 0) {
    users = await initializePrototypeUsers();
  }

  const userIdx = users.findIndex(u => u.email.toLowerCase() === email);
  if (userIdx === -1) {
    return { success: false, error: 'No user account found with that email address.' };
  }

  const newHash = await hashPassword(newPassword);
  users[userIdx].passwordHash = newHash;
  saveRegisteredUsers(users);

  return { success: true };
}

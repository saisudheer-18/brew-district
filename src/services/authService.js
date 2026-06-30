import defaultUsers from '../mocks/users.js';
import { loadItem, saveItem } from './storageService.js';
import { createToken } from '../utils/token.js';

const STORAGE_KEY = 'brew-district-users';

function storedUsers() {
  return loadItem(STORAGE_KEY) ?? defaultUsers;
}

function saveUsers(users) {
  saveItem(STORAGE_KEY, users);
}

export async function loginUser({ email, password }) {
  const users = storedUsers();
  const user = users.find(item => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
  if (!user) {
    throw new Error('Email or password is incorrect');
  }
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: createToken({ id: user.id, role: user.role })
  };
}

export async function registerUser({ name, email, password }) {
  const users = storedUsers();
  if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('A user with that email address already exists');
  }
  const nextUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    password,
    role: 'customer'
  };
  const nextUsers = [nextUser, ...users];
  saveUsers(nextUsers);
  return {
    user: { id: nextUser.id, name: nextUser.name, email: nextUser.email, role: nextUser.role },
    token: createToken({ id: nextUser.id, role: nextUser.role })
  };
}

import { supabase } from './supabase';
import { User } from '@supabase/supabase-js';

export class AuthError extends Error {
  constructor(message = 'Authentication required') {
    super(message);
    this.name = 'AuthError';
  }
}

export async function getAuthenticatedUser(): Promise<User> {
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    throw new AuthError();
  }
  
  return user;
}

export function withAuth<T extends unknown[], R>(
  fn: (user: User, ...args: T) => Promise<R>
): (...args: T) => Promise<R> {
  return async (...args: T) => {
    const user = await getAuthenticatedUser();
    return fn(user, ...args);
  };
}


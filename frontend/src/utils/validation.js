export const emailValid = email =>
 /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const passwordValid = password =>
 password.length >= 6;

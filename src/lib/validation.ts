export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function validateSignupInput(input: {
  username?: unknown;
  email?: unknown;
  password?: unknown;
}) {
  const username = typeof input.username === "string" ? input.username.trim() : "";
  const email =
    typeof input.email === "string" ? normalizeEmail(input.email) : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (username.length < 3) {
    return { error: "Username must be at least 3 characters." };
  }

  if (!isEmail(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  return { value: { username, email, password } };
}

export function validateLoginInput(input: {
  email?: unknown;
  password?: unknown;
}) {
  const email =
    typeof input.email === "string" ? normalizeEmail(input.email) : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (!isEmail(email) || password.length === 0) {
    return { error: "Email and password are required." };
  }

  return { value: { email, password } };
}

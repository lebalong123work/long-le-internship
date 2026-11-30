import { UI_STATE_MESSAGES } from '@/constants/app/uiStateMessages'

export const AUTH_TEXT = {
  logIn: 'Log In',
  signUp: 'Sign Up',
  tabsLabel: 'Log In or Sign Up',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  nameLabel: 'Full name',
  confirmPasswordLabel: 'Confirm Password',
  noAccountPrompt: "Don't have an account?",
  switchToSignUp: 'Sign up',
  haveAccountPrompt: 'Already have an account?',
  switchToLogIn: 'Log in',
  invalidCredentials: 'Incorrect email or password',
  retry: UI_STATE_MESSAGES.retry,
} as const

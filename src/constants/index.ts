/**
 * Application constants
 */

// Route paths
export const ROUTES = {
  HOME: '/',
  VIRTUAL_DOM: '/virtual-dom',
  REACT_COMPONENTS: '/react-components',
  REACT_STATE: '/react-state',
  EVENT_HANDLING: '/react-event-handling',
  COMPOSITION_VS_INHERITANCE: '/composition-vs-inheritance',
  HIGHER_ORDER_COMPONENTS: '/higher-order-components',
  RENDER_PROPS: '/react-render-props',
  CONTEXT_API: '/react-context-api',
  HOOKS: '/react-hooks',
  REDUX_TOOLKIT: '/redux-toolkit',
} as const;

// API endpoints (if you have any)
export const API_ENDPOINTS = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  // Add your API endpoints here
} as const;

// Application settings
export const APP_CONFIG = {
  NAME: 'React Learning App',
  VERSION: '1.0.0',
  DESCRIPTION: 'A comprehensive React learning application',
  DEBOUNCE_DELAY: 300,
  THROTTLE_LIMIT: 1000,
} as const;

// UI Constants
export const UI_CONSTANTS = {
  ANIMATION_DURATION: 300,
  MAX_MOBILE_WIDTH: 768,
  MAX_TABLET_WIDTH: 1024,
  SIDEBAR_WIDTH: 250,
} as const;

// Storage keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'user_preferences',
  THEME: 'app_theme',
  LANGUAGE: 'app_language',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  NOT_FOUND: 'The requested resource was not found.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  SAVE: 'Data saved successfully!',
  UPDATE: 'Data updated successfully!',
  DELETE: 'Data deleted successfully!',
} as const;

const env = import.meta.env

export const VITE_APP_BASE_API = env?.VITE_APP_BASE_API

export const action = VITE_APP_BASE_API + '/oss/updateFile'

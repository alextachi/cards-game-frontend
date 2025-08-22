/// <reference types="vite/client" />
interface ImportMetaEnv {
    readonly VITE_IS_SECURE: string
    readonly VITE_API_URL: string
    readonly VITE_HOST_URL: string
    readonly VITE_API_URL_SECURE: string
    readonly VITE_HOST_URL_SECURE: string
    readonly VITE_PORT: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

// Глобальные переменные из define
declare const IS_SECURE: boolean
declare const API_URL: string
declare const HOST_URL: string
declare const __APP_ENV__: string

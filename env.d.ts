/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_STEAM_PROFILE_PROXY_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

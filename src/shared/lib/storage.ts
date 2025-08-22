const SESSION_TOKEN_KEY = 'player-session';

export const storage = {
    getSessionToken: (): string | null => {
        return localStorage.getItem(SESSION_TOKEN_KEY);
    },

    setSessionToken: (token: string): void => {
        console.log('set', SESSION_TOKEN_KEY, token)
        localStorage.setItem(SESSION_TOKEN_KEY, token);
    },

    clearSessionToken: (): void => {
        localStorage.removeItem(SESSION_TOKEN_KEY);
    },

    getSignalRConfig: () => {
        const token = storage.getSessionToken();
        return {
            accessTokenFactory: () => token,
            withCredentials: true,
        };
    },
};
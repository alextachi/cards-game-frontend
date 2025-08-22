import { store } from "@/app/store/store";

export const waitForSocketConnection = async (): Promise<void> => {
    return new Promise((resolve) => {
        const checkConnection = () => {
            const state = store.getState();
            const hubStatus = state.hub.roomHubStatus;

            if (hubStatus === 'connected') {
                resolve();
            } else {
                setTimeout(checkConnection, 100);
            }
        };

        checkConnection();
    });
};

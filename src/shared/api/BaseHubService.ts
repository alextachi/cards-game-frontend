import { store } from '@/app/store/store';
import { setRoomHubStatus } from '@/features/hub';
import * as signalR from '@microsoft/signalr';

export abstract class BaseHubService {
    protected connection: signalR.HubConnection | null = null;
    protected url: string;

    constructor(hubName: string) {
        const apiUrl = HOST_URL;
        if (!apiUrl) {
            throw new Error('VITE_HOST_URL is not defined in the environment variables.');
        }
        this.url = `${apiUrl}/hubs/${hubName}`;
    }

    public async connect(token: string) {
        if (this.connection && this.connection.state === 'Connected') {
            return;
        }

        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(this.url, { accessTokenFactory: () => token })
            .withAutomaticReconnect()
            .build();

        this.connection?.onclose((error) => {
            console.log(`[${this.url}] Connection stopped.`);
            store.dispatch(setRoomHubStatus('disconnected'));
        });

        try {
            store.dispatch(setRoomHubStatus('connecting'));
            await this.connection.start();
            console.log(`[${this.url}] Connection started.`);
            store.dispatch(setRoomHubStatus('connected'));
        } catch (error) {
            console.error(`Failed to connect to hub ${this.url}:`, error);
            store.dispatch(setRoomHubStatus('disconnected'));
        }
    }

    public disconnect(): void {
        if (this.connection) {
            this.connection.stop();
            console.log(`[${this.url}] Connection stopped.`);
        }
    }

    protected ensureConnection(): signalR.HubConnection {
        if (!this.connection || this.connection.state !== signalR.HubConnectionState.Connected) {
            throw new Error("SignalR connection is not established.");
        }
        return this.connection;
    }

    public off(methodName: string, callback: (...args: any[]) => void): void {
        this.ensureConnection().off(methodName, callback);
    }
}
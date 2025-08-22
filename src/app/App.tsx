import React, { useEffect } from 'react';
import '@/shared/assets/styles/main.scss'
import { useAppDispatch, useAppSelector } from './store/store';
import { initializeAuth, selectIsInitialized, selectSessionLoading, selectSessionToken } from '@/features/auth';
import { roomHubService } from '@/features/room';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from '@/shared/ui/protected-route';
import { RoomsPage } from '@/pages/rooms';
import { LoginPage } from '@/pages/auth/login-page';
import { GamePage } from '@/pages/game';
import { selectRoomHubStatus } from '@/features/hub';
import { Toaster } from '@/shared/ui/components/sonner';

interface Props {
    className?: string;
}

const App: React.FC<Props> = ({ className }) => {
    const dispatch = useAppDispatch();
    const isInitialized = useAppSelector(selectIsInitialized);
    const isLoading = useAppSelector(selectSessionLoading);
    const sessionToken = useAppSelector(selectSessionToken);
    const hubStatus = useAppSelector(selectRoomHubStatus);

    useEffect(() => {
        if (!isInitialized) {
            console.log('init auth');
            dispatch(initializeAuth());
        }
    }, [dispatch, isInitialized]);

    // TODO: перенести в игру
    useEffect(() => {
        console.log('HUB connection status:', hubStatus);
        if (hubStatus === 'connected') {
            roomHubService.onGameStarted((data) => {
                console.log('game started', data);
            })

            roomHubService.onPlayerJoined((data) => {
                console.log('player joined room', data);
            })

            return () => {

            };
        }
    }, [hubStatus]);

    useEffect(() => {
        if (sessionToken) {
            roomHubService.connect(sessionToken);
        }

        return () => {
            roomHubService.disconnect();
        };
    }, [sessionToken]);


    if (!isInitialized || isLoading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <>
            <Router>
                <Routes>
                    <Route
                        path="/login"
                        element={
                            <PublicRoute>
                                <LoginPage />
                            </PublicRoute>
                        }
                    />

                    <Route
                        path="/game"
                        element={
                            <ProtectedRoute>
                                <GamePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/rooms"
                        element={
                            <ProtectedRoute>
                                <RoomsPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </Router>
            <Toaster />
        </>
    );
};

export default App;
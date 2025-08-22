import { useAppSelector } from '@/app/store/store';
import { selectIsAuthenticated } from '@/features/auth';
import React from 'react';
import { Navigate } from 'react-router-dom';

interface Props {
    children: React.ReactNode;
}

export const PublicRoute: React.FC<Props> = ({ children }) => {
    const isAuthenticated = useAppSelector(selectIsAuthenticated);

    if (isAuthenticated) {
        return <Navigate to="/rooms" replace />;
    }

    return <>{children}</>;
};
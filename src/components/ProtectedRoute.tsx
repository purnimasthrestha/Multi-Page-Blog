import React, { type JSX } from 'react'

const isAuthenticated = false; //placeholder for authenitication logic
function ProtectedRoute({ children }: { children: JSX.Element }) {
    return isAuthenticated ? children: <div>Access Denied</div>;
}

export default ProtectedRoute;
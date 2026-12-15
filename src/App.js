import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import UserDetails from './components/UserDetails';
import Welcome from './components/Welcome';
import ThankYou from './components/ThankYou';
import {
  FLOW_STORAGE_KEY,
  getCurrentUser,
  setUnauthorizedHandler,
} from './services/api';

const INITIAL_FLOW_STATE = {
  token: '',
  authUser: null,
  userDetails: null,
  welcomeCompleted: false,
};

function loadFlowState() {
  try {
    const raw = sessionStorage.getItem(FLOW_STORAGE_KEY);
    if (!raw) {
      return INITIAL_FLOW_STATE;
    }

    const parsed = JSON.parse(raw);
    const token = typeof parsed?.token === 'string' ? parsed.token : '';
    const authUser =
      parsed?.authUser && typeof parsed.authUser === 'object' ? parsed.authUser : null;

    if (!token || !authUser) {
      return INITIAL_FLOW_STATE;
    }

    return {
      token,
      authUser,
      userDetails:
        parsed?.userDetails && typeof parsed.userDetails === 'object'
          ? parsed.userDetails
          : null,
      welcomeCompleted: Boolean(parsed?.welcomeCompleted),
    };
  } catch (err) {
    return INITIAL_FLOW_STATE;
  }
}

function getFallbackRoute(flowState) {
  if (!flowState.token || !flowState.authUser) {
    return '/login';
  }
  if (!flowState.userDetails) {
    return '/user-details';
  }
  if (!flowState.welcomeCompleted) {
    return '/welcome';
  }
  return '/thank-you';
}

// Redirect back to the earliest incomplete step if the user jumps ahead via URL.
function StepGuard({ isAllowed, redirectTo, children }) {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;
}

// Shared page shell for authenticated routes so Logout stays pinned at the top-right corner.
function AuthenticatedLayout({ authUser, onLogout, children }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-brand">Front-End Case Study</span>
        <div className="header-actions">
          {authUser?.email && <span className="header-user">{authUser.email}</span>}
          <button type="button" className="btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}

function App() {
  const [flowState, setFlowState] = useState(loadFlowState);
  const navigate = useNavigate();

  // Persist progress per tab so page refreshes don't drop the user back to /login.
  useEffect(() => {
    try {
      if (flowState.token && flowState.authUser) {
        sessionStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(flowState));
      } else {
        sessionStorage.removeItem(FLOW_STORAGE_KEY);
      }
    } catch (err) {
      // Ignore storage failures in restricted browser modes.
    }
  }, [flowState]);

  const handleLogout = useCallback(() => {
    setFlowState(INITIAL_FLOW_STATE);
    try {
      sessionStorage.removeItem(FLOW_STORAGE_KEY);
    } catch (err) {
      // Ignore storage failures in restricted browser modes.
    }
    navigate('/login', { replace: true });
  }, [navigate]);

  useEffect(() => {
    setUnauthorizedHandler(handleLogout);
    return () => setUnauthorizedHandler(null);
  }, [handleLogout]);

  // Verify the persisted JWT on initial mount so expired or invalid tokens log out immediately.
  useEffect(() => {
    if (!flowState.token) {
      return undefined;
    }

    const controller = new AbortController();
    getCurrentUser(controller.signal).catch(() => {
      // 401 is handled by the Axios response interceptor.
    });

    return () => {
      controller.abort();
    };
  }, [flowState.token]);

  const handleLoginSuccess = ({ token, user }) => {
    // Reset downstream progress when starting a new login session.
    setFlowState({
      token,
      authUser: user,
      userDetails: null,
      welcomeCompleted: false,
    });
  };

  const handleSaveUserDetails = (details) => {
    setFlowState((prev) => ({
      ...prev,
      userDetails: details,
    }));
  };

  const handleCompleteWelcome = () => {
    setFlowState((prev) => ({
      ...prev,
      welcomeCompleted: true,
    }));
  };

  const fallbackRoute = getFallbackRoute(flowState);
  const canAccessUserDetails = Boolean(flowState.token && flowState.authUser);
  const canAccessWelcome = canAccessUserDetails && Boolean(flowState.userDetails);
  const canAccessThankYou = canAccessWelcome && flowState.welcomeCompleted;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/user-details"
        element={
          <StepGuard isAllowed={canAccessUserDetails} redirectTo={fallbackRoute}>
            <AuthenticatedLayout authUser={flowState.authUser} onLogout={handleLogout}>
              <UserDetails
                initialValues={flowState.userDetails}
                onSaveUserDetails={handleSaveUserDetails}
              />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route
        path="/welcome"
        element={
          <StepGuard isAllowed={canAccessWelcome} redirectTo={fallbackRoute}>
            <AuthenticatedLayout authUser={flowState.authUser} onLogout={handleLogout}>
              <Welcome
                userDetails={flowState.userDetails}
                onCompleteWelcome={handleCompleteWelcome}
              />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route
        path="/thank-you"
        element={
          <StepGuard isAllowed={canAccessThankYou} redirectTo={fallbackRoute}>
            <AuthenticatedLayout authUser={flowState.authUser} onLogout={handleLogout}>
              <ThankYou userDetails={flowState.userDetails} />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route path="*" element={<Navigate to={fallbackRoute} replace />} />
    </Routes>
  );
}

export default App;

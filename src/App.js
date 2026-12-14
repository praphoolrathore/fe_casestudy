import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import UserDetails from './components/UserDetails';
import Welcome from './components/Welcome';
import ThankYou from './components/ThankYou';

const FLOW_STORAGE_KEY = 'fe_casestudy_flow';

const INITIAL_FLOW_STATE = {
  isAuthenticated: false,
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
    return {
      isAuthenticated: Boolean(parsed?.isAuthenticated),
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
  if (!flowState.isAuthenticated) {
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
function AuthenticatedLayout({ onLogout, children }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-brand">Front-End Case Study</span>
        <button type="button" className="btn-logout" onClick={onLogout}>
          Logout
        </button>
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
      if (flowState.isAuthenticated) {
        sessionStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(flowState));
      } else {
        sessionStorage.removeItem(FLOW_STORAGE_KEY);
      }
    } catch (err) {
      // Ignore storage failures in restricted browser modes.
    }
  }, [flowState]);

  const handleLoginSuccess = () => {
    // Reset downstream progress when starting a new login session.
    setFlowState({
      isAuthenticated: true,
      userDetails: null,
      welcomeCompleted: false,
    });
  };

  const handleLogout = () => {
    setFlowState(INITIAL_FLOW_STATE);
    try {
      sessionStorage.removeItem(FLOW_STORAGE_KEY);
    } catch (err) {
      // Ignore storage failures in restricted browser modes.
    }
    navigate('/login', { replace: true });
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
  const canAccessUserDetails = flowState.isAuthenticated;
  const canAccessWelcome = canAccessUserDetails && Boolean(flowState.userDetails);
  const canAccessThankYou = canAccessWelcome && flowState.welcomeCompleted;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
      <Route
        path="/user-details"
        element={
          <StepGuard isAllowed={canAccessUserDetails} redirectTo={fallbackRoute}>
            <AuthenticatedLayout onLogout={handleLogout}>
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
            <AuthenticatedLayout onLogout={handleLogout}>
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
            <AuthenticatedLayout onLogout={handleLogout}>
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

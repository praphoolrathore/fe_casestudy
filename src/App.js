import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import UserDetails from './components/UserDetails';
import Welcome from './components/Welcome';
import ThankYou from './components/ThankYou';
import { FLOW_STORAGE_KEY } from './services/api';

const INITIAL_FLOW = {
  token: '',
  authUser: null,
  userDetails: null,
  welcomeCompleted: false,
};

function loadFlow() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(FLOW_STORAGE_KEY));
    return saved?.token && saved?.authUser ? { ...INITIAL_FLOW, ...saved } : INITIAL_FLOW;
  } catch (err) {
    return INITIAL_FLOW;
  }
}

function getFallbackRoute(flow) {
  if (!flow.token || !flow.authUser) return '/login';
  if (!flow.userDetails) return '/user-details';
  if (!flow.welcomeCompleted) return '/welcome';
  return '/thank-you';
}

function StepGuard({ isAllowed, redirectTo, children }) {
  return isAllowed ? children : <Navigate to={redirectTo} replace />;
}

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
  const [flow, setFlow] = useState(loadFlow);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      if (flow.token && flow.authUser) {
        sessionStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(flow));
      } else {
        sessionStorage.removeItem(FLOW_STORAGE_KEY);
      }
    } catch (err) {
      // Ignore storage errors in restricted modes.
    }
  }, [flow]);

  const handleLoginSuccess = ({ token, user }) => {
    setFlow({ ...INITIAL_FLOW, token, authUser: user });
  };

  const handleLogout = () => {
    setFlow(INITIAL_FLOW);
    sessionStorage.removeItem(FLOW_STORAGE_KEY);
    navigate('/login', { replace: true });
  };

  const fallback = getFallbackRoute(flow);
  const isAuthed = Boolean(flow.token && flow.authUser);
  const hasDetails = isAuthed && Boolean(flow.userDetails);
  const isDone = hasDetails && flow.welcomeCompleted;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/user-details"
        element={
          <StepGuard isAllowed={isAuthed} redirectTo={fallback}>
            <AuthenticatedLayout authUser={flow.authUser} onLogout={handleLogout}>
              <UserDetails
                initialValues={flow.userDetails}
                onSaveUserDetails={(details) => setFlow((p) => ({ ...p, userDetails: details }))}
              />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route
        path="/welcome"
        element={
          <StepGuard isAllowed={hasDetails} redirectTo={fallback}>
            <AuthenticatedLayout authUser={flow.authUser} onLogout={handleLogout}>
              <Welcome
                userDetails={flow.userDetails}
                onCompleteWelcome={() => setFlow((p) => ({ ...p, welcomeCompleted: true }))}
              />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route
        path="/thank-you"
        element={
          <StepGuard isAllowed={isDone} redirectTo={fallback}>
            <AuthenticatedLayout authUser={flow.authUser} onLogout={handleLogout}>
              <ThankYou userDetails={flow.userDetails} />
            </AuthenticatedLayout>
          </StepGuard>
        }
      />
      <Route path="*" element={<Navigate to={fallback} replace />} />
    </Routes>
  );
}

export default App;

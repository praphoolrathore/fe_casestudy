import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getSavedUserDetails } from '../services/api';

function Welcome({ userDetails, onCompleteWelcome }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const fetchDetails = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getSavedUserDetails(controller.signal);
        if (!controller.signal.aborted) {
          setSubmissions(Array.isArray(data?.details) ? data.details : []);
        }
      } catch (err) {
        // Ignore cancellations triggered by unmount or retry.
        if (axios.isCancel(err) || controller.signal.aborted) {
          return;
        }
        setError(err?.response?.data?.message || 'Failed to load saved submissions.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDetails();

    // Cancel any in-flight request on unmount or before starting a retry.
    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const handleNext = () => {
    if (loading || error) {
      return;
    }
    if (onCompleteWelcome) {
      onCompleteWelcome();
    }
    navigate('/thank-you');
  };

  return (
    <div className="app-card app-card-wide">
      <h1 className="page-title">
        {userDetails?.fullName ? `Welcome, ${userDetails.fullName}` : 'Welcome'}
      </h1>

      {userDetails && (
        <div className="user-summary">
          <strong>Latest Submission:</strong> {userDetails.fullName} | {userDetails.email} |{' '}
          {userDetails.phone}
        </div>
      )}

      {loading && <p className="status-text">Loading...</p>}

      {!loading && error && <p className="error-text">{error}</p>}

      {!loading && !error && submissions.length === 0 && (
        <p className="status-text">No saved user details found yet.</p>
      )}

      {!loading && !error && submissions.length > 0 && (
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Saved At</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.fullName}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="action-row">
        {!loading && error && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleRetry}
          >
            Retry
          </button>
        )}

        <button
          type="button"
          className="btn btn-auto"
          onClick={handleNext}
          disabled={loading || Boolean(error)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Welcome;

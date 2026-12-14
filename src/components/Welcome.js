import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../services/api';

function Welcome({ userDetails, onCompleteWelcome, onLogout }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retryCount, setRetryCount] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        const controller = new AbortController();

        const fetchUsers = async () => {
            setLoading(true);
            setError('');

            try {
                const data = await getUsers(controller.signal);
                if (!controller.signal.aborted) {
                    setUsers(Array.isArray(data) ? data : []);
                }
            } catch (err) {
                // Ignore cancellations triggered by unmount or retry.
                if (axios.isCancel(err) || controller.signal.aborted) {
                    return;
                }
                setError('Failed to load users.');
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();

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
        <div className="page-container">
            <div className="card card-wide">
                <div className="card-header">
                    <h1 className="page-title">
                        {userDetails?.fullName ? `Welcome, ${userDetails.fullName}` : 'Welcome'}
                    </h1>
                    {onLogout && (
                        <button type="button" className="btn-logout" onClick={onLogout}>
                            Logout
                        </button>
                    )}
                </div>

                {userDetails && (
                    <div className="user-summary">
                        <strong>Submitted Details:</strong> {userDetails.fullName} | {userDetails.email} |{' '}
                        {userDetails.phone}
                    </div>
                )}

                {loading && <p className="status-text">Loading...</p>}

                {!loading && error && <p className="error-text">{error}</p>}

                {!loading && !error && (
                    <div className="table-wrapper">
                        <table className="users-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phone}</td>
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
        </div>
    );
}

export default Welcome;

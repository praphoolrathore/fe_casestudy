import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserDetails } from '../services/api';

const PHONE_REGEX = /^\d{10}$/;

function UserDetails({ initialValues, onSaveUserDetails }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    fullName: initialValues?.fullName || '',
    phone: initialValues?.phone || '',
    city: initialValues?.city || '',
    role: initialValues?.role || '',
  });
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fullNameError = !values.fullName.trim()
    ? 'Full Name is required.'
    : values.fullName.trim().length < 3
    ? 'Full Name must be at least 3 characters.'
    : '';
  const phoneError = !values.phone.trim()
    ? 'Phone number is required.'
    : !PHONE_REGEX.test(values.phone.trim())
    ? 'Phone number must be exactly 10 digits.'
    : '';
  const cityError = !values.city.trim()
    ? 'City is required.'
    : values.city.trim().length < 2
    ? 'City must be at least 2 characters.'
    : '';
  const roleError = !values.role.trim()
    ? 'Role is required.'
    : values.role.trim().length < 2
    ? 'Role must be at least 2 characters.'
    : '';
  const isFormValid = !fullNameError && !phoneError && !cityError && !roleError;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setSubmitError('');
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullName: true, phone: true, city: true, role: true });
    if (!isFormValid || submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await saveUserDetails({
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        city: values.city.trim(),
        role: values.role.trim(),
      });
      onSaveUserDetails(res.details);
      navigate('/welcome');
    } catch (err) {
      setSubmitError(err?.response?.data?.message || 'Failed to save user details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-card">
      <h1 className="page-title">User Details</h1>
      <p className="page-subtitle">Please enter your details to continue.</p>

      {submitError && <div className="form-error-banner">{submitError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="user-full-name">Full Name</label>
          <input
            id="user-full-name"
            name="fullName"
            type="text"
            className={`form-input ${touched.fullName && fullNameError ? 'form-input-error' : ''}`}
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Praphool Rathore"
          />
          {touched.fullName && fullNameError && <p className="error-text">{fullNameError}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-phone">Phone</label>
          <input
            id="user-phone"
            name="phone"
            type="tel"
            className={`form-input ${touched.phone && phoneError ? 'form-input-error' : ''}`}
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="9876543210"
          />
          {touched.phone && phoneError && <p className="error-text">{phoneError}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-city">City</label>
          <input
            id="user-city"
            name="city"
            type="text"
            className={`form-input ${touched.city && cityError ? 'form-input-error' : ''}`}
            value={values.city}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Bengaluru"
          />
          {touched.city && cityError && <p className="error-text">{cityError}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-role">Role</label>
          <input
            id="user-role"
            name="role"
            type="text"
            className={`form-input ${touched.role && roleError ? 'form-input-error' : ''}`}
            value={values.role}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Software Intern"
          />
          {touched.role && roleError && <p className="error-text">{roleError}</p>}
        </div>

        <button type="submit" className="btn btn-auto" disabled={!isFormValid || submitting}>
          {submitting ? 'Saving...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default UserDetails;

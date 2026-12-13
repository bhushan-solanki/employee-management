import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { createEmployee } from "../features/employees/employeeThunks";
import { clearCreateStatus } from "../features/employees/employeeSlice";

const resetValues = {
  firstName: "",
  lastName: "",
  email: "",
  age: "",
  gender: "",
  phone: "",
  department: "",
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AddEmployee() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { createStatus, createError } = useSelector((state) => state.employees);
  const [form, setForm] = useState(resetValues);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  useEffect(() => () => dispatch(clearCreateStatus()), [dispatch]);
  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setMessage("");
  }
  function validateForm() {
    const validationErrors = {};
    if (!form.firstName.trim())
      validationErrors.firstName = "First name is required.";
    if (!form.lastName.trim())
      validationErrors.lastName = "Last name is required.";
    if (!form.email.trim()) validationErrors.email = "Email is required.";
    else if (!emailPattern.test(form.email))
      validationErrors.email = "Enter a valid email address.";
    if (!form.age) validationErrors.age = "Age is required.";
    else if (
      !Number.isInteger(Number(form.age)) ||
      Number(form.age) < 18 ||
      Number(form.age) > 100
    )
      validationErrors.age = "Enter a valid number between 18 and 100.";
    if (!form.gender) validationErrors.gender = "Choose a gender.";
    if (!form.phone.trim())
      validationErrors.phone = "Phone number is required.";
    if (!form.department.trim())
      validationErrors.department = "Department is required.";
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  }
  async function submit(event) {
    event.preventDefault();
    setMessage("");
    if (!validateForm()) return;

    const employee = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      age: Number(form.age),
      gender: form.gender.toLowerCase(),
      phone: form.phone.trim(),
      company: { department: form.department.trim() },
    };

    await dispatch(createEmployee(employee)).unwrap();
    setForm(resetValues);
    setErrors({});
    setMessage("Employee added successfully.");
    window.setTimeout(() => navigate("/employees"), 1200);
  }
  return (
    <>
      <div className="breadcrumb-back">
        <Link to="/employees">← &nbsp;Back to Employee List</Link>
      </div>
      <div className="page-heading add-heading">
        <div>
          <h2>Add a new employee</h2>
        </div>
      </div>
      <div className="form-layout">
        <form className="form-card" onSubmit={submit} noValidate>
          <div className="form-card-heading">
            <div>
              <h2>Personal details</h2>
              <p>
                Fields marked with <span className="required">*</span> are
                required.
              </p>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="firstName">
                First name<span className="required">*</span>
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First name"
                value={form.firstName}
                onChange={update}
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName ? "firstName-error" : undefined
                }
              />
              {errors.firstName && (
                <span className="field-error" id="firstName-error">
                  {errors.firstName}
                </span>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="lastName">
                Last name<span className="required">*</span>
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Last name"
                value={form.lastName}
                onChange={update}
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={
                  errors.lastName ? "lastName-error" : undefined
                }
              />
              {errors.lastName && (
                <span className="field-error" id="lastName-error">
                  {errors.lastName}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="age">
                Age<span className="required">*</span>
              </label>
              <input
                id="age"
                name="age"
                type="number"
                min="18"
                max="100"
                placeholder="Age"
                value={form.age}
                onChange={update}
                aria-invalid={Boolean(errors.age)}
              />
              {errors.age && <span className="field-error">{errors.age}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="gender">
                Gender<span className="required">*</span>
              </label>
              <select
                id="gender"
                name="gender"
                value={form.gender}
                onChange={update}
                aria-invalid={Boolean(errors.gender)}
              >
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              {errors.gender && (
                <span className="field-error">{errors.gender}</span>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="email">
                Work email<span className="required">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={update}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span className="field-error" id="email-error">
                  {errors.email}
                </span>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="phone">
                Phone number<span className="required">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 123-456-7890"
                value={form.phone}
                onChange={update}
                maxLength={15}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <span className="field-error" id="phone-error">
                  {errors.phone}
                </span>
              )}
            </div>
            <div className="form-field full-field">
              <label htmlFor="department">
                Department<span className="required">*</span>
              </label>
              <input
                id="department"
                name="department"
                placeholder="e.g. Design, Engineering, Marketing"
                value={form.department}
                onChange={update}
                aria-invalid={Boolean(errors.department)}
              />
              {errors.department && (
                <span className="field-error">{errors.department}</span>
              )}
            </div>
          </div>
          {message && (
            <div className="success-banner" role="status">
              ✓ &nbsp;{message}
            </div>
          )}
          {createError && (
            <div className="error-banner" role="alert">
              {createError}
            </div>
          )}
          <div className="form-actions">
            <Link className="secondary-button" to="/employees">
              Cancel
            </Link>
            <button
              type="submit"
              className="primary-button"
              disabled={createStatus === "loading"}
            >
              {createStatus === "loading" ? (
                <>
                  <span className="button-spinner" /> Saving…
                </>
              ) : (
                <>
                  Save employee <span>→</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

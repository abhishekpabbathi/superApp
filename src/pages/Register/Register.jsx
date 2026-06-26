import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/useStore";

export default function Register() {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [checked, setChecked] = useState(false);
  const [errors, setErrors] = useState({});

  const updateInput = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: "", checkbox: "" });
  };

  const validate = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;

    if (!form.name.trim()) newErrors.name = "Field is required";
    if (!form.username.trim()) newErrors.username = "Field is required";
    if (!form.email.trim()) newErrors.email = "Field is required";
    else if (!emailPattern.test(form.email)) newErrors.email = "Enter valid email";
    if (!form.mobile.trim()) newErrors.mobile = "Field is required";
    else if (!mobilePattern.test(form.mobile)) newErrors.mobile = "Enter valid 10 digit mobile number";
    if (!checked) newErrors.checkbox = "Check this box if you want to proceed";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    setUser(form);
    navigate("/categories");
  };

  return (
    <main className="register-page">
      <section className="register-hero">
        <h1>
          Discover new things on
          <br />
          Superapp
        </h1>
      </section>

      <section className="register-panel">
        <div className="register-form-box">
          <h2>Super app</h2>
          <p className="register-subtitle">Create your new account</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <input
                className={errors.name ? "input-error" : ""}
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => updateInput("name", e.target.value)}
              />
              {errors.name && <span>{errors.name}</span>}
            </div>

            <div className="form-group">
              <input
                className={errors.username ? "input-error" : ""}
                type="text"
                placeholder="UserName"
                value={form.username}
                onChange={(e) => updateInput("username", e.target.value)}
              />
              {errors.username && <span>{errors.username}</span>}
            </div>

            <div className="form-group">
              <input
                className={errors.email ? "input-error" : ""}
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => updateInput("email", e.target.value)}
              />
              {errors.email && <span>{errors.email}</span>}
            </div>

            <div className="form-group">
              <input
                className={errors.mobile ? "input-error" : ""}
                type="tel"
                placeholder="Mobile"
                maxLength="10"
                value={form.mobile}
                onChange={(e) =>
                  updateInput("mobile", e.target.value.replace(/\D/g, ""))
                }
              />
              {errors.mobile && <span>{errors.mobile}</span>}
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => {
                  setChecked(e.target.checked);
                  setErrors({ ...errors, checkbox: "" });
                }}
              />
              <span>Share my registration data with Superapp</span>
            </label>

            {errors.checkbox && (
              <small className="check-error">{errors.checkbox}</small>
            )}

            <button className="signup-btn" type="submit">
              SIGN UP
            </button>
          </form>

          <p className="terms">
            By clicking on Sign up, you agree to Superapp{" "}
            <b>Terms and Conditions of Use</b>
          </p>

          <p className="terms">
            To learn more about how Superapp collects, uses, shares and protects
            your personal data please read Superapp <b>Privacy Policy</b>
          </p>
        </div>
      </section>
    </main>
  );
}

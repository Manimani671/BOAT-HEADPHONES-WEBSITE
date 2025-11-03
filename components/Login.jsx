import { useState } from "react";

function Login({ onClose }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login form data:", formData);
  }

  return (
    <div className="modal fade show d-block  " tabIndex="-1" aria-modal="true" role="dialog">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-dark border border-secondary-subtle w-75">
          <div className="modal-body p-4 position-relative">
            <button
              type="button"
              className="btn-close btn-close-white position-absolute top-0 end-0 mt-2 me-2"
              onClick={onClose}
              aria-label="Close"
            > </button>
            <h4 className="text-white mb-3">Login</h4>
            <form   onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  name="email"
                  type="email"
                  className="form-control bg-dark border-secondary-subtle"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="password"
                  type="password"
                  className="form-control bg-dark border-secondary-subtle"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-danger">
                  Login
                </button>
              </div>
            </form>
            <div className="text-center mt-3 text-white">-------Or Login With--------</div>
            <div className="d-flex justify-content-between gap-2 mt-3">
              <button type="button" className="btn btn-primary ps-4 pe-4">
                Facebook
              </button>
              <button type="button" className="btn btn-danger ps-4 pe-4">
                Google
              </button>
              <button type="button" className="btn btn-info text-white ps-4 pe-4">
                Twitter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

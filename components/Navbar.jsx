
import { useState, useRef, useEffect } from "react";
import "/src/components/style.css";
import { FaSearch, FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("signup");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showSearchHint, setShowSearchHint] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };


  const [showSearch, setShowSearch] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const inputRef = useRef(null)
  

  useEffect(()=>{
    if(showSearch && inputRef.current){
      inputRef.current.focus()
    }
  },[showSearch])

  useEffect(()=>{
    function onKey(e){
      if(e.key === 'Escape') setShowSearch(false)
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[])

  const submitSearch = (e)=>{
    e.preventDefault()
    const q = searchTerm.trim()
    if(!q) return setShowSearch(false)
  
  window.location.href = `/All?search=${encodeURIComponent(q)}`
  setShowSearch(false)
  setSearchTerm('')
  }

  const openSignup = () => {
    setModalType("signup");
    setShowModal(true);
  };

  const openLogin = () => {
    setModalType("login");
    setShowModal(true);
  };

  return (
    <>
  <nav className="navbar navbar-expand-lg navbar-light shadow-lg h-21 bg-body-rounded fixed-top bg-black position-fixed mt-0">
      
        <div className="container-fluid">
          <Link to="/" className="text-decoration-none text-white">
            <h3>Tech-Shop</h3>
          </Link>

          <div className="d-flex ms-auto align-items-center">
            <div className="me-3">
              {!showSearch ? (
                <button className="btn btn-link text-white p-0" onClick={()=>setShowSearch(true)} aria-label="Open search">
                  <FaSearch />
                </button>
              ) : (
                <form className="d-flex align-items-center" onSubmit={submitSearch}>
                  <input
                    ref={inputRef}
                    value={searchTerm}
                    onChange={e=>setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="form-control form-control-sm"
                    style={{width: 220}}
                    aria-label="Search"
                  />
                  <button type="submit" className="btn btn-sm btn-danger ms-2">Search</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary ms-2" onClick={()=>{setShowSearch(false); setSearchTerm('')}} aria-label="Close search">✕</button>
                </form>
              )}
            </div>

            <Link to="/Cart">
              <FaShoppingCart />
              <sup className="bg-danger badge rounded-circle"></sup>
            </Link>

            <div className="user-dropdown dropdown me-5">
              <FaUserCircle className="ml-4" onClick={openSignup} />
            </div>
          </div>
        </div>
      </nav>

      {showModal && modalType === "signup" && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          aria-labelledby="signupModalLabel"
          aria-modal="true"
          role="dialog"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark border border-secondary-subtle w-75">
              <div className="modal-body p-4 position-relative">
                <button
                  type="button"
                  className="btn-close btn-close-white position-absolute top-0 end-0 mt-2 me-2"
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                > </button>
                <h4 className="text-white mb-3">Sign Up</h4>
                <div className="d-flex mb-3">
                  <p className="text-white me-1 opacity-50">
                    Already have an account?
                  </p>
                  <span
                    className="text-white cursor-pointer"
                    onClick={openLogin}
                  >
                    Login
                  </span>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <input
                      name="username"
                      type="text"
                      className="form-control bg-dark border-secondary-subtle"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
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
                  <div className="mb-3">
                    <input
                      name="confirmPassword"
                      type="password"
                      className="form-control bg-dark border-secondary-subtle"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-danger">
                      Sign Up
                    </button>
                  </div>
                </form>
                <div className="text-center mt-3 text-white">
                  -------Or Login With--------
                </div>
                <div className="d-flex justify-content-between gap-2 mt-3">
                  <button type="button" className="btn btn-primary ps-4 pe-4">
                    Facebook
                  </button>
                  <button type="button" className="btn btn-danger ps-4 pe-4">
                    Google
                  </button>
                  <button
                    type="button"
                    className="btn btn-info text-white ps-4 pe-4"
                  >
                    Twitter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && modalType === "login" && (
        <Login onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default Navbar;

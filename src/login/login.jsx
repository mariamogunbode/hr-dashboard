import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css"


export function Login() {
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    if(!validEmail()) {
      setEmailError("Please enter a valid address");
      return;
    }  

    setEmailError("");

    if (!password.trim()) {
      setPasswordError("Please enter your password");
      return;
    }

    setPasswordError("");

    try {
    setLoading(true);

    const response = await
    fetch(`${import.meta.env.VITE_API_URL}/api/auth/login"`, {
      method: "POST",
      headers: {
        "content-Type": "application/json"
      },
      body: JSON.stringify({
        email: emailAddress,
        password: password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    localStorage.setItem("token", data.token);
    navigate("/dashboard");

    } catch (error) {
      setLoginError(error.message);

    } finally {
      setLoading(false);
    }

  }
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validEmail = () => {
    return emailPattern.test(emailAddress);
  };

  return(
    <div className="login-container">
      <div className="branding-container">
        <div className="brand-floating-shapes">
            <span className=" brand-shape brand-shape-one"></span>
            <span className="brand-shape brand-shape-two"></span>
            <span className="brand-shape brand-shape-three"></span>
          </div>
        <div className="brand-content">
        <h1>Technify</h1>
        <h2>Simplify the way you manage your people</h2>
        <p>A smarter way to organize your workforce,manage operations and keep your team connected.</p>
        </div>
      </div>
      <div className="login-input-container">
        <div className="welcome-container">
         <h1>Get Started</h1>
          <h2>Welcome to TechNify</h2>
          <h2>Where your tech willingness for solution makes you qualify to be part of us</h2>
        </div>
        <div className="input-container">
          <div className="floating-shapes">
            <span className=" shape shape-one"></span>
            <span className="shape shape-two"></span>
            <span className="shape shape-three"></span>
          </div>
          <h3>Sign in</h3>

          <form onSubmit={handleSubmit} noValidate>
            <div className="label-input">
            <label>Email Address</label>
             <input 
              value={emailAddress}
              onChange={(e) => {setEmailAddress(e.target.value)
                setEmailError("");
                setLoginError("");
              }}
              placeholder="Enter your email"
              type="email"/>

              {emailError && <p>{emailError}</p>}
              </div>
          
       
          <div className="label-input">
            <label>Password</label>
            <div className="password-field">
             <input 
              value={password}
              onChange={(e) => {setPassword(e.target.value);
            setPasswordError("");
            setLoginError(""); }}
              placeholder="Enter your password"
              type={showPassword? "text" : "password"}/>
              
              <button
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword(!showPassword)}>
                {showPassword? "Hide" : "Show"}
              </button>
              {passwordError && <p>{passwordError}</p>}
              {loginError && <p>{loginError}</p>}
            </div>
           </div>
          <button 
          className="login-button"
          type="submit"
          disabled={loading}>
            {loading? "Loggin in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import "./login.css"


export function Login() {
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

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
    setLoading(true);
  }
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validEmail = () => {
    return emailPattern.test(emailAddress);
  };

  return(
    <div className="login-container">
      <div className="branding-container"></div>
      <div className="login-input-container">
        <div className="welcome-container">
         <h1>Get Started</h1>
          <h2>Welcome to TechNify</h2>
          <h2>Where your tech willingness for solution makes you qualify to be part of us</h2>
        </div>
        <div className="input-container">
          <h1>Sign in</h1>

          <form onSubmit={handleSubmit} noValidate>
            <label>Email Address</label>
             <input 
              value={emailAddress}
              onChange={(e) => {setEmailAddress(e.target.value)
                setEmailError("");
              }}
              placeholder="Enter your email"
              type="email"/>

              {emailError && <p>{emailError}</p>}
          
            <label>Password</label>
            <div>
             <input 
              value={password}
              onChange={(e) => {setPassword(e.target.value);
            setPasswordError(""); }}
              placeholder="Enter your password"
              type={showPassword? "text" : "password"}/>

              <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}>
                {showPassword? "Hide" : "Show"}
              </button>
              {passwordError && <p>{passwordError}</p>}
            </div>
          <button type="submit"
          disabled={loading}>
            {loading? "Loggin in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
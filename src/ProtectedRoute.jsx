import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

export function ProtectedRoute({ children}) {

  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(
    () => Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }
  

  const verifyToken = async () => {
     
     try {
      const response = await 
      fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      
     if (response.ok) {
      setIsVerified(true);
     } else {
      localStorage.removeItem("token");
      setIsVerified(false);
     }

     } catch (error) {
      console.log(error);
      setIsVerified(false);

     } finally {
      setIsLoading(false);
     }
    };
  
      verifyToken();
     }, []);
  

  if (isLoading) {
    return <p>Verifying access...</p>;
  }

  if (!isVerified) {
        return <Navigate to="/login" replace />;
  }

  return children;
}

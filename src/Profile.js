import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const token = localStorage.getItem('token');
  const [user, setUser] = useState(null);
  const navi = useNavigate();

  useEffect(() => {
    if (!token) {
      navi('/');
      return;
    }

    axios.get("https://ask-7wd1.onrender.com/api/auth/profile", {
      headers: { authorization: `Bearer ${token}` }
    })
    .then(res => setUser(res.data))
    .catch(err => console.log(err));
  }, [token, navi]);

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{height: "100vh"}}>
        <h3>Loading profile...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Your Profile</h2>
      <div className="card mx-auto" style={{ maxWidth: "400px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}>
        <div className="card-body text-center">
          <h4 className="card-title" style={{}}>{user.name}</h4>
          <p className="card-text">{user.email}</p>
          <button 
            className="btn btn-danger mt-3"
            onClick={() => {
              localStorage.removeItem('token');
              navi('/');
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

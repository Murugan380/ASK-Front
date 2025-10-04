import { useState,useEffect,useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function App() {
  const val = useRef({});
  const navi = useNavigate();
  const token=localStorage.getItem('token')
  const [check, setCheck] = useState("");
  const [load, setLoad] = useState(true);
  useEffect(()=>{
if(token){
    navi('profile')
  }
  },[])

  function chan(e) {
    val.current[e.target.name] = e.target.value;
  }

  function inser(e) {
    e.preventDefault();
    if (!/^[a-z0-9._%+-]+@gmail+\.com$/i.test(val.current.email)) {
      setCheck("Invalid Email");
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(val.current.password)) {
      setCheck("Invalid Password");
    } else {
      setLoad(false);
      axios.post("https://ask-7wd1.onrender.com/api/auth/login", val.current)
        .then(res => {
          setLoad(true);
          if (res.data.message.toLowerCase().includes("invalid")) {
            setCheck("Invalid user");
          } else if (res.data.message === "success") {
            localStorage.setItem("token", res.data.token);
            navi('profile');
          } else {
            setCheck("Something went wrong");
          }
        })
        .catch(err => { console.log(err); setLoad(true); });
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={inser}>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              className="form-control"
              onChange={e => { chan(e); setCheck("") }}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Enter your Password"
              className="form-control"
              onChange={e => { chan(e); setCheck("") }}
              required
            />
          </div>
          {check && <div className="text-danger mb-3">{check}</div>}
          <button type="submit" className="btn btn-primary w-100 mb-2">{load ? "Login" : "Logging in..."}</button>
          <input type="reset" className="btn btn-secondary w-100" onClick={(e)=>setCheck("")}/>
        </form>
        <p className="text-center mt-3">
          Don't have an account? <a href='sign'>Sign Up</a>
        </p>
      </div>
    </div>
  );
}

export default App;

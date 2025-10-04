import { useState, useRef ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Sign() {
  const val = useRef({});
  const navi = useNavigate();
  const [check, setCheck] = useState("");
  const [load, setLoad] = useState(true);
   const token=localStorage.getItem('token')
   useEffect(()=>{
if(token){
    navi('/profile')
  }
  },[])
  function chan(e) {
    val.current[e.target.name] = e.target.value;
  }
  function inser(e) {
    e.preventDefault();
    if (!val.current.name) {
      setCheck("Enter the Name");
    } else if (!/^[a-z0-9._%+-]+@gmail+\.com$/i.test(val.current.email)) {
      setCheck("Invalid Email");
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(val.current.password)) {
      setCheck("Password must have 8 characters and special character");
    } else if (val.current.password !== val.current.conpassword) {
      setCheck("Confirm password as same as password");
    } else {
      setCheck("");
      setLoad(false);
      axios.post("https://ask-7wd1.onrender.com/api/auth/register", val.current)
        .then(res => {
          setLoad(true);
          if (res.data === "successful") {
            alert("Registration Success");
            navi('/');
          } else if (res.data === "Already exits") {
            setCheck(res.data);
          } else {
            console.log("res.data", res.data);
          }
        })
        .catch(err => {
          console.log("error", err);
          setCheck(err.response?.data?.error || "Something went wrong");
          setLoad(true);
        });
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <div className="card shadow p-4" style={{ maxWidth: "450px", width: "100%" }}>
        <h3 className="text-center mb-4">Sign Up</h3>
        <form onSubmit={inser}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              className="form-control"
              onChange={e => { chan(e); setCheck("") }}
              required
            />
          </div>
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
          <div className="mb-3">
            <input
              type="password"
              name="conpassword"
              placeholder="Confirm Password"
              className="form-control"
              onChange={e => { chan(e); setCheck("") }}
              required
            />
          </div>
          {check && <div className="text-danger mb-3">{check}</div>}
          <button type="submit" className="btn btn-primary w-100 mb-2">{load ? "Submit" : "Submitting..."}</button>
          <input type="reset" className="btn btn-secondary w-100" onClick={(e)=>setCheck("")}/>
        </form>
        <p className="text-center mt-3">
          Already have an account? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Sign;

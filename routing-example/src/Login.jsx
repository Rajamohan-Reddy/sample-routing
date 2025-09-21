import { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate, Navigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showErrorMsg, setErrorMsg] = useState("");
  const [isError, setError] = useState(false);
  let navigate = useNavigate();
  function onSubmitSuccess(jWtToken) {
    Cookies.set("jwt_token", jWtToken, { expires: 1 });
    setError(false);
    navigate("/");
  }

  function onSubmitFailure(errorMsg) {
    setError(true);
    setErrorMsg(errorMsg);
  }
  async function submitForm(event) {
    event.preventDefault();
    let userDetails = { username, password };
    const url = "https://apis.ccbp.in/login";
    let options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
    if (response.ok) {
      return onSubmitSuccess(data.jwt_token);
    } else {
      return onSubmitFailure(data.error_msg);
    }
  }

  const jwtToken = Cookies.get("jwt_token");
  if (jwtToken !== undefined) {
    return <Navigate to="/" />;
  }

  return (
    <>
      <form onSubmit={() => submitForm(event)}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            onChange={(event) => {
              setUsername(event.target.value);
            }}
            value={username}
          />
        </div>
        <div>
          <label id="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
          {isError && <p>{showErrorMsg}</p>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Login;

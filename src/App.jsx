import { useState } from "react";
import { useMsal, useAccount } from "@azure/msal-react";
import { loginRequest, apiConfig } from "./authConfig";
import axios from "axios";

function App() {
  const { instance, accounts } = useMsal();
  const account = useAccount(accounts[0] || {});
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    await instance.loginPopup(loginRequest);
  };

  const handleLogout = () => {
    instance.logoutRedirect({
      postLogoutRedirectUri: "https://react-test-app-kohl.vercel.app/", // must match Azure App Registration
    });
  };

  const callApi = async () => {
    try {
      const response = await instance.acquireTokenSilent({
        ...loginRequest,
        account: account,
      });

      const token = response.accessToken;
      console.log("token: ", token);
      const res = await axios.get(`${apiConfig.endpoint}/expenses`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage(res.data.message);
    } catch (error) {
      console.error(error);
      setMessage("API call failed");
    }
  };

  return (
    <div className="p-5">
      <h1>React + .NET + Azure AD SSO</h1>
      {!account ? (
        <button onClick={handleLogin}>Login with Microsoft</button>
      ) : (
        <>
          <p>Welcome, {account.username}</p>
          <button onClick={callApi}>Call API (Read)</button>
          <button onClick={handleLogout}>Logout</button>
          <p>{message}</p>
        </>
      )}
    </div>
  );
}

export default App;

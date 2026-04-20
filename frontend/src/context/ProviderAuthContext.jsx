import { createContext, useEffect, useState } from "react";

export const ProviderAuthContext = createContext();

export const ProviderAuthProvider = ({ children }) => {
  const [provider, setProvider] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("servicehubProvider");
    if (stored) setProvider(JSON.parse(stored));
  }, []);

  const loginProvider = (providerData, token) => {
    console.log("LOGIN PROVIDER CALLED", providerData);
    // clear user session
    localStorage.removeItem("servicehubUser");
    localStorage.removeItem("servicehubToken");

    setProvider(providerData);
    localStorage.setItem("servicehubProvider", JSON.stringify(providerData));
    localStorage.setItem("servicehubProviderToken", token);
  };

  const logoutProvider = () => {
    setProvider(null);
    localStorage.removeItem("servicehubProvider");
    localStorage.removeItem("servicehubProviderToken");
  };

  return (
    <ProviderAuthContext.Provider
      value={{ provider, loginProvider, logoutProvider }}
    >
      {children}
    </ProviderAuthContext.Provider>
  );
};

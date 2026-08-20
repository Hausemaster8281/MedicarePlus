import { useEffect, useState, useContext } from "react";
import { authContext } from "../context/AuthContext.jsx";

const useFetchData = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { token } = useContext(authContext);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.message || result.detail || "Request failed");
        }
        setData(result.data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        if (err.name === 'TypeError' && err.message.includes('fetch')) {
          setError("Unable to connect to server. Please check if the backend is running.");
        } else {
          setError(err.message);
        }
      }
    };
    fetchData();
  }, [url, token]);
  return { data, loading, error };
};

export default useFetchData;

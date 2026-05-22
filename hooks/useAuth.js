// useAuth Hook
import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add auth logic here
  }, []);

  return { user, loading };
}

export default useAuth;

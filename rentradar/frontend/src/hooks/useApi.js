import { useEffect, useState } from 'react';

export default function useApi(load, key) {
  const [state, setState] = useState({ key: null });
  useEffect(() => {
    let active = true;
    load()
      .then(data => active && setState({ key, data }))
      .catch(() => active && setState({ key, error: true }));
    return () => { active = false; };
  }, [key]);
  return state.key === key ? { ...state, loading: false } : { loading: true };
}

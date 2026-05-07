import { useEffect, useState } from 'react';
import { onSnapshot } from 'firebase/firestore';

const useRealtime = (queryRef, enabled = true) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled || !queryRef) return;
    const unsub = onSnapshot(
      queryRef,
      (snapshot) => {
        const next = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setData(next);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [enabled, queryRef]);

  return { data, loading, error };
};

export default useRealtime;

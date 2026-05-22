// useDraft Hook
import { useState, useEffect } from 'react';

export function useDraft() {
  const [draft, setDraft] = useState(null);

  // Add draft logic here

  return { draft, setDraft };
}

export default useDraft;

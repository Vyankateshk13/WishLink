// useUpload Hook
import { useState } from 'react';

export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Add upload logic here

  return { uploading, progress };
}

export default useUpload;

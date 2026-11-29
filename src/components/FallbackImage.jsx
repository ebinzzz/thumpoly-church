import { useState } from 'react';

// Image that swaps to a tinted placeholder with a glyph if the file is missing.
export default function FallbackImage({ src, alt, glyph }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="img-fallback">{glyph}</div>;
  return <img src={src} alt={alt} onError={() => setFailed(true)} />;
}

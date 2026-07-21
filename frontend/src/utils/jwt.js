// decode a JWT payload without verifying (payload is just {id, name, iat, exp})
export function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)); // atob alone mangles multi-byte UTF-8 (Korean names)
  } catch {
    return null;
  }
}

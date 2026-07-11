// License verification using ECDSA P-256 (Web Crypto API)
const PUBLIC_KEY_B64 = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEYUQkppOo0M8wpz/RcxcdMof00hgu8QCZWZvbUYOz4S8xT4KaQfEfVCzmrrVyfi8eP4L81PHUOc+XTxNy9NR50A==";

// Helpers to handle base64url decoding in browser / extension context
function base64urlToBuf(base64url) {
  let base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const raw = atob(base64);
  const buf = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    buf[i] = raw.charCodeAt(i);
  }
  return buf.buffer;
}

function strToBuf(str) {
  const buf = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) {
    buf[i] = str.charCodeAt(i);
  }
  return buf.buffer;
}

async function importPublicKey(b64) {
  const binaryDer = base64urlToBuf(b64);
  return await crypto.subtle.importKey(
    "spki",
    binaryDer,
    {
      name: "ECDSA",
      namedCurve: "P-256"
    },
    true,
    ["verify"]
  );
}

/**
 * Verifies a license key offline.
 * @param {string} licenseKey - The base64url encoded license key (data.signature)
 * @returns {Promise<{valid: boolean, email?: string, expires?: number, created?: number, reason?: string}>}
 */
export async function verifyLicense(licenseKey) {
  if (!licenseKey || typeof licenseKey !== 'string') {
    return { valid: false, reason: "License key is missing or invalid format" };
  }

  const parts = licenseKey.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: "Invalid license key structure" };
  }

  const [dataB64, sigB64] = parts;

  try {
    // Decode data
    const dataStr = atob(dataB64.replace(/-/g, '+').replace(/_/g, '/'));
    const data = JSON.parse(dataStr);

    if (!data.email || !data.created || !data.expires) {
      return { valid: false, reason: "Missing required license fields" };
    }

    // Verify signature
    const publicKey = await importPublicKey(PUBLIC_KEY_B64);
    const dataBuf = strToBuf(dataStr);
    const sigBuf = base64urlToBuf(sigB64);

    const verified = await crypto.subtle.verify(
      {
        name: "ECDSA",
        hash: { name: "SHA-256" }
      },
      publicKey,
      sigBuf,
      dataBuf
    );

    if (!verified) {
      return { valid: false, reason: "License key signature is invalid (tampered key)" };
    }

    // Validate timestamps
    const now = Date.now();
    if (now < data.created) {
      return { valid: false, reason: "System time mismatch (clock set too far back)" };
    }
    if (now > data.expires) {
      return { valid: false, reason: "License has expired" };
    }

    return {
      valid: true,
      email: data.email,
      expires: data.expires,
      created: data.created
    };
  } catch (err) {
    return { valid: false, reason: "Failed to parse or verify license key: " + err.message };
  }
}

/**
 * Checks stored license and returns its status.
 */
export async function checkLicenseStatus() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['licenseKey'], async (result) => {
      if (!result.licenseKey) {
        resolve({ valid: false, reason: "Unactivated" });
        return;
      }
      const status = await verifyLicense(result.licenseKey);
      resolve(status);
    });
  });
}

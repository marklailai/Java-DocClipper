const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const KEY_FILE = path.join(__dirname, 'keys.json');

function generateKeys() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'prime256v1',
    publicKeyEncoding: { type: 'spki', format: 'der' },
    privateKeyEncoding: { type: 'pkcs8', format: 'der' }
  });

  const keys = {
    publicKey: publicKey.toString('base64'),
    privateKey: privateKey.toString('base64')
  };

  fs.writeFileSync(KEY_FILE, JSON.stringify(keys, null, 2));
  console.log("Keys generated successfully and saved to:", KEY_FILE);
  console.log("\nPublic Key (Base64 for browser):");
  console.log(keys.publicKey);
}

function loadKeys() {
  if (!fs.existsSync(KEY_FILE)) {
    console.log("No keys found. Generating new ones...");
    generateKeys();
  }
  return JSON.parse(fs.readFileSync(KEY_FILE, 'utf8'));
}

function createLicense(email, durationDays = 365) {
  const keys = loadKeys();
  const privateKey = crypto.createPrivateKey({
    key: Buffer.from(keys.privateKey, 'base64'),
    format: 'der',
    type: 'pkcs8'
  });

  const created = Date.now();
  const expires = created + (durationDays * 24 * 60 * 60 * 1000);

  const licenseData = {
    email: email,
    created: created,
    expires: expires
  };

  const licenseStr = JSON.stringify(licenseData);
  const licenseBase64 = Buffer.from(licenseStr).toString('base64url');

  // Sign using ECDSA SHA-256
  const sign = crypto.createSign('SHA256');
  sign.update(licenseStr);
  sign.end();
  const signature = sign.sign({ key: privateKey, dsaEncoding: 'ieee-p1363' });
  const signatureBase64 = signature.toString('base64url');

  const licenseKey = `${licenseBase64}.${signatureBase64}`;
  
  const licenseFilename = 'license.lic';
  fs.writeFileSync(licenseFilename, licenseKey);
  
  console.log(`\nLicense key generated and saved to file: ${licenseFilename}`);
  console.log(`License key for ${email} (valid for ${durationDays} days):`);
  console.log(licenseKey);
  console.log("\nParsed Details:", JSON.stringify(licenseData, null, 2));
  return licenseKey;
}

// CLI usage
const args = process.argv.slice(2);
if (args[0] === 'generate') {
  generateKeys();
} else if (args[0] === 'license') {
  const email = args[1];
  const days = args[2] ? parseInt(args[2], 10) : 365;
  if (!email) {
    console.log("Usage: node generate_key.js license <email> [days]");
    process.exit(1);
  }
  createLicense(email, days);
} else {
  console.log("Usage:");
  console.log("  node generate_key.js generate           # Generate new P-256 keys");
  console.log("  node generate_key.js license <email>    # Create 1-year license key");
}

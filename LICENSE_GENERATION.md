# How to Generate License Keys for Customers

Follow these instructions to generate offline cryptographic license keys/files for your customers.

---

## Prerequisites
Ensure you have **Node.js** installed on your computer.

---

## 1. Generating a License Key (Standard 1-Year)

Open your terminal in the root of the extension folder (`E:\3_Code\J_Java\feishuClip_standalone`) and run:

```bash
node generate_key.js license customer@example.com
```

* Replace `customer@example.com` with your customer's email.
* This will:
  1. Print the license key string to the console.
  2. Create/overwrite a file named **`license.lic`** in the same folder. You can deliver this file to the customer.

---

## 2. Generating a License with Custom Duration

If you want to generate a trial or custom license (e.g., 30 days), append the number of days to the end:

```bash
node generate_key.js license customer@example.com 30
```

---

## 3. Re-Generating Keys (Only if you want to invalidate all old licenses)

If you ever need to reset/invalidate all previously issued licenses, you can generate a new cryptographic keypair:

```bash
node generate_key.js generate
```

> [!WARNING]
> Generating a new keypair overwrites `keys.json`. Once overwritten, any existing licenses issued using the old keys will instantly become invalid. You will need to rebuild the extension (`node obfuscate.js`) so that the extension contains the new public key.

---

## Security & Key Protection

The extension uses an **asymmetric key pair (ECDSA P-256)** for verification. Here is how key storage and security are handled:

### 1. Key Storage
* **Private Key:** Stored locally in your [keys.json](file:///e:/3_Code/J_Java/feishuClip_standalone/keys.json) file. **This file is automatically excluded from your distribution (`dist/`) build.** Keep it safe; anyone with access to it can generate valid licenses for your extension.
* **Public Key:** Hardcoded as a string constant in the extension's logic (`client/license.js` and `worker.js`). 

### 2. Threat Model & Obfuscation Defense
While the public key is embedded in the client-side code, a malicious user cannot easily replace it to bypass licensing due to the following protection layers built into `node obfuscate.js`:
* **RC4 String Encryption:** The public key string is encrypted using RC4 and split across a randomized string array during build. It is never stored in plain text inside `dist/`.
* **Tampering Barrier:** If a user manually alters the extension's code, they invalidate its signature, forcing them to run Chrome in "Developer Mode" which triggers persistent warnings on browser startup.
* **Economic Security:** The effort required to reverse-engineer RC4 string tables, patch the public key, and manage Developer Mode warnings is far greater than the subscription cost for 99.9% of users.

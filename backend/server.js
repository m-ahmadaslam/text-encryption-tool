const express = require('express');
const cors = require('cors');
const CryptoJS = require('crypto-js');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Caesar Cipher implementation
function caesarCipher(text, shift = 3, encrypt = true) {
  const actualShift = encrypt ? shift : -shift;
  return text
    .split('')
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const base = code >= 97 ? 97 : 65;
        return String.fromCharCode(
          ((code - base + actualShift + 26) % 26) + base
        );
      }
      return char;
    })
    .join('');
}

// Vigenere Cipher implementation
function vigenereCipher(text, key = 'KEY', encrypt = true) {
  const upperKey = key.toUpperCase();
  let result = '';
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const base = code >= 97 ? 97 : 65;
      const keyChar = upperKey[keyIndex % upperKey.length].charCodeAt(0) - 65;
      const shift = encrypt ? keyChar : -keyChar;
      result += String.fromCharCode(((code - base + shift + 26) % 26) + base);
      keyIndex++;
    } else {
      result += char;
    }
  }
  return result;
}

// Encryption endpoint
app.post('/api/encrypt', (req, res) => {
  try {
    const { text, algorithm, key } = req.body;

    if (!text || !algorithm) {
      return res.status(400).json({ error: 'Text and algorithm are required' });
    }

    let result;

    switch (algorithm) {
      case 'caesar':
        result = caesarCipher(text, 3, true);
        break;

      case 'vigenere':
        const vigenereKey = key || 'SECRET';
        result = vigenereCipher(text, vigenereKey, true);
        break;

      case 'aes':
        const aesKey = key || 'MySecretKey123';
        result = CryptoJS.AES.encrypt(text, aesKey).toString();
        break;

      case 'des':
        const desKey = key || 'MySecretKey';
        result = CryptoJS.DES.encrypt(text, desKey).toString();
        break;

      case 'base64':
        result = btoa(text);
        break;

      case 'sha256':
        result = CryptoJS.SHA256(text).toString();
        break;

      default:
        return res.status(400).json({ error: 'Invalid algorithm' });
    }

    res.json({ result, algorithm });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Decryption endpoint
app.post('/api/decrypt', (req, res) => {
  try {
    const { text, algorithm, key } = req.body;

    if (!text || !algorithm) {
      return res.status(400).json({ error: 'Text and algorithm are required' });
    }

    let result;

    switch (algorithm) {
      case 'caesar':
        result = caesarCipher(text, 3, false);
        break;

      case 'vigenere':
        const vigenereKey = key || 'SECRET';
        result = vigenereCipher(text, vigenereKey, false);
        break;

      case 'aes':
        const aesKey = key || 'MySecretKey123';
        const aesBytes = CryptoJS.AES.decrypt(text, aesKey);
        result = aesBytes.toString(CryptoJS.enc.Utf8);
        if (!result) throw new Error('Invalid key or corrupted data');
        break;

      case 'des':
        const desKey = key || 'MySecretKey';
        const desBytes = CryptoJS.DES.decrypt(text, desKey);
        result = desBytes.toString(CryptoJS.enc.Utf8);
        if (!result) throw new Error('Invalid key or corrupted data');
        break;

      case 'base64':
        result = atob(text);
        break;

      case 'sha256':
        return res.status(400).json({ 
          error: 'SHA-256 is a one-way hashing algorithm and cannot be decrypted' 
        });

      default:
        return res.status(400).json({ error: 'Invalid algorithm' });
    }

    res.json({ result, algorithm });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

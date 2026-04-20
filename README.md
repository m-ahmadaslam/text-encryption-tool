# Text Encryption Tool

A web-based text encryption and decryption application built with React.js, Node.js, and Express. This tool supports multiple encryption algorithms including Caesar Cipher, Vigenere Cipher, AES, DES, Base64 encoding, and SHA-256 hashing.

## Features

- **Multiple Encryption Algorithms**: Caesar Cipher, Vigenere Cipher, AES, DES, Base64, SHA-256
- **Encryption & Decryption**: Encrypt and decrypt messages (except SHA-256 which is one-way)
- **Key-based Encryption**: Support for custom keys in Vigenere, AES, and DES
- **Copy to Clipboard**: Easy copying of encrypted/decrypted text
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Validation**: Input validation to prevent empty submissions
- **Algorithm Information**: Educational descriptions for each algorithm

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios (HTTP client)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- CryptoJS (encryption library)
- CORS (cross-origin support)

## Project Structure

```
text-encryption-tool/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Tailwind CSS imports
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

The frontend will run on http://localhost:3000

## Encryption Algorithms Explained

### 1. Caesar Cipher
A substitution cipher where each letter in the plaintext is shifted by 3 positions down the alphabet. One of the simplest encryption techniques.

**Example**: `HELLO` → `KHOOR`

### 2. Vigenere Cipher
A polyalphabetic substitution cipher that uses a keyword to determine the shift for each letter. More secure than Caesar cipher.

**Example**: With key `KEY`, `HELLO` → `RIJVS`

### 3. AES (Advanced Encryption Standard)
A symmetric encryption algorithm widely used across the globe. It uses the same key for encryption and decryption.

- Key sizes: 128, 192, or 256 bits
- Block size: 128 bits
- Industry standard for secure data transmission

### 4. DES (Data Encryption Standard)
An older symmetric-key algorithm that was once the standard for encryption. Uses 56-bit keys.

- Block size: 64 bits
- Key size: 56 bits
- Considered less secure today but historically significant

### 5. Base64 Encoding
Not technically encryption, but a binary-to-text encoding scheme. Used to represent binary data in ASCII format.

**Example**: `Hello` → `SGVsbG8=`

### 6. SHA-256 (Secure Hash Algorithm)
A cryptographic hash function that produces a fixed-size 256-bit (32-byte) hash. **One-way function** - cannot be decrypted.

- Used for data integrity verification
- Password hashing
- Blockchain technology

## API Endpoints

### POST /api/encrypt
Encrypts the provided text using the specified algorithm.

**Request Body:**
```json
{
  "text": "Hello World",
  "algorithm": "aes",
  "key": "MySecretKey"
}
```

**Response:**
```json
{
  "result": "encrypted_text_here",
  "algorithm": "aes"
}
```

### POST /api/decrypt
Decrypts the provided text using the specified algorithm.

**Request Body:**
```json
{
  "text": "encrypted_text_here",
  "algorithm": "aes",
  "key": "MySecretKey"
}
```

**Response:**
```json
{
  "result": "Hello World",
  "algorithm": "aes"
}
```

## Usage Guide

1. **Select Mode**: Choose between Encrypt or Decrypt
2. **Choose Algorithm**: Select from the dropdown menu
3. **Enter Key** (if required): For Vigenere, AES, and DES algorithms
4. **Input Text**: Enter the text to encrypt or decrypt
5. **Process**: Click the Encrypt/Decrypt button
6. **Copy Result**: Use the copy button to copy the output

## Security Notes

- This tool is for educational purposes
- Default keys are provided for convenience but should not be used for sensitive data
- Always use strong, unique keys for production use
- SHA-256 is a one-way hash and cannot be reversed

## Author

**Muhammad Aslam**
- GitHub: [@m-ahmadaslam](https://github.com/m-ahmadaslam)
- Email: muhammad.ahmadaslam2003@gmail.com

## License

This project is open source and available for educational use.

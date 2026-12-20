# Learn about hashing

Basics, algorithms, and security notes

## What is a hash?

A cryptographic hash is a one-way function that converts data of any size into a fixed-length digest. Hashing is **irreversible** — you cannot recover the original data from a hash. Good hashes are deterministic, fast to compute, infeasible to invert, and resistant to collisions.

## Common algorithms

- **SHA-1:** 160-bit output, considered broken for collision resistance.
- **SHA-256 / SHA-512:** Modern choices from the SHA-2 family, widely recommended.
- **MD5:** 128-bit output, broken — avoid for security uses.

## Use cases

- File integrity checks and content addressing.
- Digital signatures (used within higher-level constructions).
- Message authentication with **HMAC** (hash + secret key).

## Security tips

- Do **not** store passwords with plain hashes — use Argon2, scrypt, or bcrypt.
- Prefer SHA-256/512 for general hashing; avoid MD5 and SHA-1 for new systems.
- Use HMAC for authenticity (hash alone does not authenticate data).

## Web3 & crypto

- **Ethereum:** Uses *Keccak‑256* (often called *keccak256*), which differs slightly from standardized SHA‑3. Addresses are the last 20 bytes of `keccak256(publicKey)`. Checksum casing per **EIP‑55**.
- **Bitcoin:** Block/Tx IDs use *double SHA‑256*. Legacy addresses use *HASH160* = RIPEMD‑160(SHA‑256(pubkey)), then Base58Check with a 4‑byte checksum.
- **Merkle trees:** Transactions are hashed pairwise up a tree to a *merkle root* stored in the block header. Proofs allow light clients to verify inclusion.
- **Proof‑of‑Work:** Miners vary a nonce so `hash(blockHeader)` is below a target (difficulty). Lower targets require more work.
- **Signatures:** Ethereum uses secp256k1 ECDSA and recovers signer via `ecrecover`. Prefer domain‑separated messages (**EIP‑191**) or typed data (**EIP‑712**).
- **Smart contracts:** Hash with `keccak256(abi.encode(...))` for type‑safety; avoid `abi.encodePacked(...)` with concatenated dynamic types due to potential collision ambiguities.
- **In the browser:** WebCrypto supports SHA‑2 (e.g., SHA‑256/512) but *not* Keccak‑256. Use a library (e.g., *ethers* or *js‑sha3*) for `keccak256`.

import { NextRequest, NextResponse } from "next/server";
import { SignJWT, EncryptJWT, base64url } from "jose";

// Use environment variables for private key and encryption secret
const mavenPrivateKey =
  process.env.MAVEN_PRIVATE_KEY || "your-private-key-here";
const mavenEncryptionSecret =
  process.env.MAVEN_ENCRYPTION_SECRET || "your-encryption-secret-here";

const base64ToArrayBuffer = (base64: string) => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

const mavenKey = await crypto.subtle.importKey(
  "pkcs8",
  base64ToArrayBuffer(mavenPrivateKey),
  {
    name: "ECDSA",
    namedCurve: "P-256",
  },
  false,
  ["sign"],
);

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json();

    // Validate input
    if (!userData.id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 },
      );
    }

    // 1. Sign the user data with your private key (ES256 algorithm)
    const signedJWT = await new SignJWT(userData)
      .setProtectedHeader({ alg: "ES256" })
      .setIssuedAt()
      .setExpirationTime("1d")
      .sign(mavenKey);

    // 2. Encrypt the signed JWT using your encryption secret
    const encryptedJWT = await new EncryptJWT({ jwt: signedJWT })
      .setProtectedHeader({ alg: "dir", enc: "A128CBC-HS256" })
      .encrypt(base64url.decode(mavenEncryptionSecret));

    return NextResponse.json({ token: encryptedJWT });
  } catch (error) {
    console.error("Error generating token:", error);
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 },
    );
  }
}

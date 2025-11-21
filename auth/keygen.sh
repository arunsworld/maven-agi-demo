# Generate JWT public/private key pair for use in JWT (ES256 algorithm)
openssl ecparam -name prime256v1 -genkey -out jwt.es256.priv
openssl ec -in jwt.es256.priv -pubout -outform PEM -out jwt.es256.pub

# Create PKCS8 format
openssl pkcs8 -topk8 -inform PEM -outform DER -in jwt.es256.priv -out jwt.es256.pkcs8 -nocrypt
base64 -i jwt.es256.pkcs8 > jwt.es256.pkcs8.base64

openssl rand -base64 32 > encryption_secret.txt

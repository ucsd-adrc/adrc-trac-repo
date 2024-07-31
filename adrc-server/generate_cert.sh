mkdir -p certs
openssl req -x509 -newkey rsa:4096 -keyout certs/key.pem -out certs/cert.pem -sha256 -days 3650 -nodes -subj "/C=US/ST=CA/L=LaJolla/O=UCSD/OU=SDSC/CN=localhost"


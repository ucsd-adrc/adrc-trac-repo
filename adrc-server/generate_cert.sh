script_dir=$(dirname "$0")
mkdir -p $script_dir/certs
openssl req -x509 -newkey rsa:4096 -keyout $script_dir/certs/key.pem -out $script_dir/certs/cert.pem -sha256 -days 3650 -nodes -subj "/C=US/ST=CA/L=LaJolla/O=UCSD/OU=SDSC/CN=localhost"
openssl req -x509 -newkey rsa:4096 -keyout $script_dir/certs/adrc-key.pem -out $script_dir/certs/adrc-cert.pem -sha256 -days 3650 -nodes -subj "/C=US/ST=CA/L=LaJolla/O=UCSD/OU=SDSC/CN=adrc-http"



from dotenv import load_dotenv

# Load secret keys before importing security modules
load_dotenv()

from app.security.authentication import (
    hash_password,
    verify_password,
    create_access_token
)

from app.security.anonymization import (
    anonymize_network_record
)

from app.security.encryption import (
    encrypt_text,
    decrypt_text
)


print("\n================================")
print(" PRISM-IDS SECURITY TESTING")
print("================================")


# TEST 1: PASSWORD HASHING
print("\n1. Testing Password Hashing")

password = "PrismTest@123"

hashed_password = hash_password(password)

print("Password hashed:", hashed_password != password)
print("Password verification:", verify_password(
    password, hashed_password
))


# TEST 2: JWT AUTHENTICATION TOKEN
print("\n2. Testing JWT Authentication")

token = create_access_token(
    user_id="USER001",
    organization_id="ORG001",
    roles=["admin"]
)

print("JWT token generated:", bool(token))


# TEST 3: NETWORK DATA PSEUDONYMIZATION
print("\n3. Testing Network Data Pseudonymization")

network_record = {
    "source_ip": "192.168.1.10",
    "destination_ip": "192.168.1.20",
    "device_id": "LAPTOP-001",
    "protocol": "TCP",
    "destination_port": 443
}

protected_record = anonymize_network_record(network_record)

print("Original record:", network_record)
print("Protected record:", protected_record)

print(
    "Original IP hidden:",
    protected_record["source_ip"] != network_record["source_ip"]
)


# TEST 4: DATA ENCRYPTION
print("\n4. Testing Data Encryption")

sensitive_data = "PRISM-IDS confidential security information"

encrypted_data = encrypt_text(sensitive_data)
decrypted_data = decrypt_text(encrypted_data)

print("Encrypted data:", encrypted_data)
print("Decryption successful:", decrypted_data == sensitive_data)


print("\n================================")
print(" SECURITY TESTING COMPLETED")
print("================================")

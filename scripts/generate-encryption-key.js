/**
 * Generate a secure encryption key for the application
 */

const crypto = require('crypto');

const key = crypto.randomBytes(32).toString('base64');

console.log('\n🔐 Generated Encryption Key:');
console.log('================================');
console.log(key);
console.log('================================');
console.log('\n📋 Add this to your .env file as:');
console.log(`ENCRYPTION_KEY="${key}"`);
console.log('\n⚠️  IMPORTANT: Keep this key secret! Never commit it to version control.\n');

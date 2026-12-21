import { writeFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'

// Saves the first admin's email and password hash, so the hosted site gets the same login as this computer.
// The password can't be read back from the hash. Use a long random one: the hash is stored in the repository.
const db = new DatabaseSync('ridgemain.db', { readOnly: true })
const login = db.prepare('SELECT email, salt, hash FROM users ORDER BY id LIMIT 1').get()
if (!login) throw new Error('There is no admin account yet. Run `npm run setup` first.')
writeFileSync('src/seed/hosted-login.json', JSON.stringify(login, null, 2) + '\n')
console.log(`The hosted site will use the login for ${login.email} after the next push.`)

import bcrypt from 'bcrypt';

//generating pepper key
const pepper = "9290e383d77360a0fb3cc2dc2bace51f"
const password = "Password"

//salting data
const salt = await bcrypt.genSalt(10)
const hash = await bcrypt.hash(password + pepper, salt)
const hash2 = await bcrypt.hash(password, salt)
console.log(password, pepper, salt, hash, hash2)

//  compare data

const hashValid = await bcrypt.compare(password, hash) //false
const hashValid2 = await bcrypt.compare(password + pepper, hash) //true

console.log(hashValid, hashValid2)
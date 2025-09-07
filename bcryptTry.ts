import bcrypt from 'bcrypt'


async function hashPassword(password: string, saltRounds: number) {
    let salt: string;
    let hashedPassword: string;

    salt = await bcrypt.genSalt(saltRounds);
    hashedPassword = await bcrypt.hash(password, salt);

    return hashedPassword;
}

const password = "password";
const saltRounds = 16;
const hashedPassword = await hashPassword(password, saltRounds);
const passwordValid = await bcrypt.compare(password, hashedPassword);

console.log(password, hashedPassword, passwordValid)
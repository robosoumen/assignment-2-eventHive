import bcrypt from "bcryptjs";

const hashPassword =async(plainPassword : string) => {
    return await bcrypt.hash(plainPassword,10);
}

const compareHash = async(plainPassword : string, hashPassword : string) => {
    return bcrypt.compare(plainPassword,hashPassword)
}

export const passwordHelpers = {
    hashPassword,compareHash
}
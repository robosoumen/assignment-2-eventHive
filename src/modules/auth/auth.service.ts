import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtPayload";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const register = async (payLoad: IUser) => {

    const { name, email, password, role } = payLoad

    const hashedPassword = await passwordHelpers.hashPassword(password)

    const result = await pool.query(`
            INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);

    return result
}

const login = async(email : string, password : string) => {
    const isUserExists = await pool.query("SELECT * FROM users WHERE email = $1",[email]);

    const user = isUserExists.rows[0];
    console.log(user)

    if(!user || !passwordHelpers.compareHash(password,user.password)){
        const error = new Error("Invalid Email Or Password!!");

        throw error;
    }

    const token = jwtHelpers.generateToken({
        id : user.id,
        email : user.email,
        role : user.role,
    });

    return {user, token}
}

export const authService = {
    register,
    login,
}
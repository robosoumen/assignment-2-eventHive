import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtPayload";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const register = async (payLoad: IUser) => {

    const { name, email, password, role = "attendee" } = payLoad

    const hashedPassword = await passwordHelpers.hashPassword(password)

    const result = await pool.query(`
            INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *`, [name, email, hashedPassword, role]);

            delete result.rows[0].password;

    return result
}

const login = async(email : string, password : string) => {
    const isUserExists = await pool.query("SELECT * FROM users WHERE email = $1",[email]);

    delete isUserExists.rows[0].password
    delete isUserExists.rows[0].created_at
    delete isUserExists.rows[0].updated_at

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
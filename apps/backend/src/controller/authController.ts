import { Request, Response } from "express";
import { signInSchema, signUpSchema } from "../schema.js";
import { prisma } from "@repo/database";
import { JWT_SECRET, SALTROUNDS } from "../config.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export async function signup(req: Request, res: Response) {
    try {
        const userSignup = signUpSchema.safeParse(req.body);
        if (!userSignup.success) {
            return res.status(400).json({
                message: "Invalid format"
            })
        }
        const salt = parseInt(SALTROUNDS!);
        const hashedPwd = await bcrypt.hash(
            userSignup.data.password,
            salt
        );

        const findUser = await prisma.user.findUnique({
            where: {
                email: userSignup.data.email
            }
        })
        if (findUser) {
            return res.status(409).json({
                message: "Email already exists"
            })
        }
        const newUser = await prisma.user.create({
            data: {
                username: userSignup.data.username,
                email: userSignup.data.email,
                password: hashedPwd
            }
        })

        const user = {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            password: newUser.password
        }

        const token = jwt.sign(user, JWT_SECRET!);
        res.cookie("jwt", token, {
            httpOnly: true,
            secure: true,
            maxAge: 30 * 24 * 60 * 60 * 1000,
        })

        return res.status(200).json({
            message: "user signedUp successfully",
            user,
            token
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internet server error"
        })
    }
}

export async function signin(req: Request, res: Response) {
    try {
        const validateUser = signInSchema.safeParse(req.body);
        if (!validateUser.success) {
            return res.status(401).json({
                message: "Invalid inputs"
            })
        }
        const getUser = await prisma.user.findFirst({
            where: {
                email: validateUser.data.email
            }
        })
        if (!getUser) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        const checkPassword = await bcrypt.compare(
            validateUser.data.email,
            getUser.password
        )
        if (!checkPassword) {
            return res.status(401).json({
                message: "Incorrect Password"
            })
        }

        const user = {
            id: getUser.id,
            username: getUser.username,
            email: getUser.email
        }

        const token = jwt.sign(user, JWT_SECRET!);
        res.cookie("jwt", token, {
            httpOnly: true,
            secure: true,
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });
        return res.json({
            message: "user signed up",
            user,
            token
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Error signining in"
        })
    }
}

export async function signOut(req:Request, res: Response){
    res.clearCookie("jwt");
    res.json({
        message: "User loggeed out"
    })
}
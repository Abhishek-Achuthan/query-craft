import { RequestHandler } from "express";
import { createUser, deleteUser, getUser, getUsers, updateUser } from "../services/service";



export const handleInsert: RequestHandler = async (req, res, next) => {
    try {
        const { name, age, email } = req.body;
        const result = await createUser(name, email, age);
        res.status(201).json({ message: "User created successfully", data: result });
    } catch (error) {
        next(error);
    }
}

export const handleGetUsers: RequestHandler = async (req, res, next) => {
    try {
        const { currentPage, limit } = req.body;
        const result = await getUsers(currentPage, limit);
        const totalUsers = Number(result[0]?.total_count ?? 0);
        const totalPages = Math.ceil(totalUsers / limit);

        const pagination = {
            currentPage,
            limit,
            totalPages,
            totalUsers,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1
        };

        res.status(200).json({ message: 'success', data: result, pagination });
    } catch (error) {
        next(error);
    }
}

export const handleGetUser: RequestHandler = async (req, res, next) => {
    try {
        const { id } = req.params
        if (typeof id !== "string") {
            res.status(400).json({ message: "Invalid user Id" });
            return;
        }

        const data = await getUser(id);
        if (!data) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        res.status(200).json({ message: 'success', data: data });
    } catch (error) {
        next(error)
    }
}

export const handleDeleteUser: RequestHandler = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (typeof id !== 'string') {
            return;
        }
        const data = await deleteUser(id);

        if (data === 0) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}


export const handleUpdateUser: RequestHandler = async (req, res, next) => {
    try {
        const { id } = req.params;
        const input = req.body;

        if (!id || typeof id !== 'string') return

        const result = await updateUser(input, id);
        res.status(200).json({ message: "Update successfull" });
    } catch (error) {
        next(error);
    }
}
import express from 'express';
import { handleDeleteUser, handleGetUser, handleGetUsers, handleInsert, handleUpdateUser } from '../controllers/controller';

export const router = express.Router();


router
    .route('/user')
    .post(handleInsert)
    .get(handleGetUsers);


router
    .route('/user/:id')
    .get(handleGetUser)
    .delete(handleDeleteUser)
    .patch(handleUpdateUser);


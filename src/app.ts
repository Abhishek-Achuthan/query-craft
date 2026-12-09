import express, { NextFunction, Request, Response } from 'express';
import { router } from './routes/routes'

const app = express();

app.use(express.json());

app.use('/',router);

app.use((error:Error,req:Request,res:Response,next:NextFunction)=> {
    if(error instanceof Error) {
        console.error(error.message);
        res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
})

export default app;
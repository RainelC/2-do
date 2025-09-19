import { NextFunction, Response,Request } from "express";
import { HttpException } from "../exceptions/exception";

function errorMiddleware(error: HttpException, req: Request, res: Response, next: NextFunction){
    const status = error.status ? error.status : 500;
    const message = status === 500 ? "Something went wrong, try again later" : error.message;
    const errors = error.error;
    res.status(status).send({ status, message, error: errors});
}

export default errorMiddleware;
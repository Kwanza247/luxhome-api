import { Request, Response, NextFunction } from "express";

export const testApi = (
    req:Request,
    res: Response,
    next: NextFunction
) => {
    try{
        //logic here
        res.status(200).json({
            // status: 
            message: "LUX HOMES API RUNNING SUCCESFULLY!",
            // data: {}

        })
    }catch(error){
        next(error)
    }
};



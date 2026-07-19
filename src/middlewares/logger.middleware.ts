import {type Response, type Request, type NextFunction} from 'express'

export const logApp = (req: Request, res: Response, next: NextFunction) =>{
    console.log(`[LOG] ${req.method} ${req.url}`)
    next()
}
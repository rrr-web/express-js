import {type Request, type Response, type NextFunction} from 'express'

export const validateApiKey = (req: Request, res: Response, next: NextFunction): void => {
    const apiKey = req.headers['x-api-key']

    if(!apiKey || apiKey !== 'RAHASIA123'){
        res.status(401).json({
            "success" : false,
            "message" : "Akses ditolak",
            "error"   : "API key tidak valid atau tidak ditemukan"
        })
        return
    }
    next()
}
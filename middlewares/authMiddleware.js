import jwt from 'jsonwebtoken'

// authentication checking

export const checkAuth = (req,res,next) => {
    const token = req.headers.authorization?.split(' ')[1]
    if(!token){
        return  res.status(401).json({ message: "Not authorized, no token" })
    }
    try{
        const verified = jwt.verify(token , process.env.JWT_SECRET)
        if(!verified){
            res.status(401).json({ message: "Invalid token" })
        }
        req.user = verified;
        next();

    }catch(error){
            res.status(401).json(error)
        }
    
}
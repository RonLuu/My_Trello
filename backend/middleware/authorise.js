import jwt from "jsonwebtoken"

export const authoriseUser = async(req, res, next) => {
    try {
        const authorisationHeader = req.headers.authorization;
        if (!authorisationHeader || !authorisationHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Unauthorised" })
        }

        const token = authorisationHeader.split(" ")[1]
        if (!token) {
            return res.status(401).json({ error: "No token provided" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded) {
            return res.status(401).json({ error: "Invalid token" })
        }

        req.userId = decoded.userId
        
        next()
    } catch (error) {
        console.log("Error in authorise middleware", error.message)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}
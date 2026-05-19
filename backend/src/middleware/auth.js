import jwt from "jsonwebtoken";

const authenticationMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({message: "Unauthorized. Please add valid token"});
  }

  // getting token from the Bearer string
  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, name, email } = decoded
    req.user = { id, name, email }
    next();
  } catch (error) {
    return res.status(401).json({msg: "Unauthorized. Please add valid token"});
  }
}

export default authenticationMiddleware
import User from '../models/User.js'
import bcrypt from 'bcrypt'
import generateToken from '../utils/generateToken.js'
import {StatusCodes} from '../utils/statusCodes.js'

const registerController = async (req, res) => {
    const {name, username, email, password} = req.body;    
    
    const existing = await User.findOne({email});
    if(existing){
      return res.status(StatusCodes.BAD_REQUEST).json({message: "Email already exists"});
    }
    
    const isUsernameNotAvail = await User.findOne({username});
    if(isUsernameNotAvail){
      return res.status(StatusCodes.BAD_REQUEST).json({message: "Username is not available"});
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name, email, password: hashedPassword, username 
    })

    res.status(StatusCodes.CREATED).json({message: "User created successfully"});
}

const loginController = async (req, res) => {
    const {email, password} = req.body;

    const user = await User.findOne({email}).select('password');

    if(!user){
      return res.status(StatusCodes.BAD_REQUEST).json({message: "User doesn't exists"});
    }
    
    if(!(await bcrypt.compare(password, user.password))){
      return res.status(StatusCodes.BAD_REQUEST).json({message: "Username or password is incorrect"});
    }

    const token = generateToken(user._id);

    res.status(StatusCodes.OK).json({id: user._id, token});
}

export {
  registerController,
  loginController,
} 



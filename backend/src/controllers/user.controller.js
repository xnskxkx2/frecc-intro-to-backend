import { User } from '../models/user.model.js';

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Enter all the fields!' })
    }

    // check if user already exists
    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    const existingUsername = await User.findOne({ username: username.toLowerCase() });
    if (existingEmail || existingUsername) {
      return res.status(400).json({ message: 'User already exists!' })
    }
    

    // create user
    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password,
      loggedIn: false,
    });

    res.status(201).json({
      message: 'User registered',
      user: { id: user._id, email: user.email, username: user.username }
    })
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message })
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Enter email and password!' })
    }

    // check if the user already exists
    const user = await User.findOne({
      email: email.toLowerCase()
    });

    if (!user) return res.status(400).json({ message: 'User not found' });
    
    // compare passwords
    const isMatch = await user.comparePassword(password);
    
    if(!isMatch) return res.status(400).json({
      message: "Invalid credentials"
    })

    res.status(200).json({
      message: 'User logged',
      user: { id: user._id, email: user.email, username: user.username }
    })
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message })
  }
}

const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({
      email
    });

    if (!user) return res.status(404).json({
      message: 'User not found'
    })

    res.status(200).json({
      message: "Logout successful"
    })
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}

export {
  registerUser,
  loginUser,
  logoutUser
};

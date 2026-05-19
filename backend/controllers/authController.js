const jwt = require('jsonwebtoken');
const { getData, saveData } = require('../utils/db');
const { v4: uuidv4 } = require('uuid');

const JWT_SECRET = process.env.JWT_SECRET || 'freshbasket_secret_key';

// Mock OTP storage (in real app, this would be Redis or a database with TTL)
let mockOTPs = {};

exports.sendOTP = (req, res) => {
  const { mobileNumber } = req.body;
  if (!mobileNumber) return res.status(400).json({ message: 'Mobile number is required' });

  // Simulate OTP generation
  const otp = '123456'; // For demo purposes
  mockOTPs[mobileNumber] = otp;

  res.status(200).json({ message: `OTP sent to ${mobileNumber} (Simulated: ${otp})`, otp });
};

exports.verifyOTP = (req, res) => {
  const { mobileNumber, otp } = req.body;

  if (mockOTPs[mobileNumber] === otp) {
    const users = getData('users');
    let user = users.find(u => u.mobileNumber === mobileNumber);

    if (!user) {
      user = {
        id: uuidv4(),
        mobileNumber,
        role: 'user',
        createdAt: new Date().toISOString()
      };
      users.push(user);
      saveData('users', users);
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    delete mockOTPs[mobileNumber];
    res.status(200).json({ token, user });
  } else {
    res.status(400).json({ message: 'Invalid OTP' });
  }
};

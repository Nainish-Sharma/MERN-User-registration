const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendMail } = require('../utils/sendMail');

exports.register = async (req, res) => {
  try {
    const { username, email, password, isDemo } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed, isDemo: !!isDemo });
    res.json({ success: true, message: 'Registered' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' }).json({ success: true, user: { username: user.username, email: user.email, isAdmin: user.isAdmin } });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.logout = (req, res) => {
  res.clearCookie('token').json({ success: true });
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Email not found' });
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = Date.now() + 10*60*1000;
    await user.save();
    await sendMail(email, 'Your OTP Code', `Your OTP is ${otp}. It expires in 10 minutes.`);
    res.json({ success: true, message: 'OTP sent' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.otp !== otp || Date.now() > user.otpExpiry) return res.status(400).json({ message: 'Invalid or expired OTP' });
    const token = jwt.sign({ id: user._id, action: 'reset' }, process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ success: true, resetToken: token });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;
    const payload = jwt.verify(resetToken, process.env.JWT_SECRET);
    if (payload.action !== 'reset') return res.status(400).json({ message: 'Invalid token' });
    const user = await User.findById(payload.id);
    if (!user) return res.status(400).json({ message: 'User not found' });
    const same = await bcrypt.compare(newPassword, user.password);
    if (same) return res.status(400).json({ message: 'New password cannot be same as old' });
    user.password = await bcrypt.hash(newPassword, 10);
    user.passwordChanged = true;
    user.otp = undefined; user.otpExpiry = undefined;
    await user.save();
    res.json({ success: true, message: 'Password updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.me = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select('-password -otp -otpExpiry');
    res.json({ user });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.adminStats = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.isAdmin) return res.status(403).json({ message: 'Forbidden' });
    const total = await User.countDocuments();
    const changed = await User.countDocuments({ passwordChanged: true });
    res.json({ total, changed });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
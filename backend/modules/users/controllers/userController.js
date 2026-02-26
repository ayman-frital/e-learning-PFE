import { UserService } from '../services/userService.js';
import { sendContactEmail } from "../../../core/mailer/emails.js";

export const createUser = async (req, res) => {
  try {
    const user = await UserService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getCurrentUserProfile = async (req, res) => {
  try {
    const user = await UserService.getUserById(req.user._id);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updateCurrentUserProfile = async (req, res) => {
  try {
    const user = await UserService.updateUser(req.user._id, req.body);
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    const filter = q ? {
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ]
    } : {};
    const result = await UserService.getAllUsers(filter, req.query);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const result = await UserService.getAllUsers({}, req.query);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await UserService.getUserById(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await UserService.updateUser(req.params.id, req.body);
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const result = await UserService.deleteUser(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const contact = async (req, res) => {
    try {
        // Assuming req.user is populated by auth middleware
        const user = req.user;
        
        if (user) {
            const { name, email, message } = req.body;
            
            // Validate inputs
            if (!name || !email || !message) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide name, email and message'
                });
            }
            
            // Send the contact email
            await sendContactEmail(name, email, message);
            
            return res.status(200).json({
                success: true,
                message: 'Contact email sent successfully'
            });
        } else {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });
        }
    } catch (error) {
        console.error('Contact form submission error:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to send contact email'
        });
    }
}
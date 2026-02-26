import { login, signup } from '../controllers/userController.js';
import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import createToken from '../utils/createToken.js';

// Mock dependencies
jest.mock('../models/userModel.js');
jest.mock('bcryptjs');
jest.mock('../utils/createToken.js');

describe('User Controller', () => {
    describe('login', () => {
        let req, res;

        beforeEach(() => {
            req = {
                body: {}
            };
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
                send: jest.fn()
            };
            jest.clearAllMocks();
        });

        it('should convert email to lowercase before querying the database', async () => {
            // Arrange
            const emailInput = 'TestUser@Example.COM';
            const emailLower = 'testuser@example.com';
            const passwordInput = 'password123';
            
            req.body = {
                email: emailInput,
                password: passwordInput
            };

            const mockUser = {
                _id: 'user_id_123',
                username: 'TestUser',
                email: emailLower,
                password: 'hashedPassword',
                isAdmin: false
            };

            User.findOne.mockResolvedValue(mockUser);
            bcrypt.compare.mockResolvedValue(true);

            // Act
            await login(req, res);

            // Assert
            // Verify that User.findOne was called with the lowercase version of the email
            expect(User.findOne).toHaveBeenCalledWith({ email: emailLower });
            
            // Verify successful login response
            expect(res.status).toHaveBeenCalledWith(201);
        });

        it('should return 401 if password is incorrect', async () => {
            // Arrange
            req.body = {
                email: 'test@example.com',
                password: 'wrongpassword'
            };

            const mockUser = {
                _id: 'user_id_123',
                username: 'TestUser',
                email: 'test@example.com',
                password: 'hashedPassword',
                isAdmin: false
            };

            User.findOne.mockResolvedValue(mockUser);
            bcrypt.compare.mockResolvedValue(false);

            // Act
            await login(req, res);

            // Assert
            expect(res.status).toHaveBeenCalledWith(401);
            expect(res.json).toHaveBeenCalledWith({
                success: false,
                message: 'Invalid credentials'
            });
        });
    });

    describe('signup', () => {
        it('should successfully create a new user', async () => {
            // Arrange
            req.body = {
                username: 'New User',
                email: 'new@example.com',
                password: 'password123'
            };

            User.findOne.mockResolvedValue(null);
            bcrypt.genSalt.mockResolvedValue('salt');
            bcrypt.hash.mockResolvedValue('hashedPassword');

            // Mock User constructor to return an object with properties and save method
            User.mockImplementation((data) => ({
                ...data,
                _id: 'new_user_id',
                isAdmin: false,
                save: jest.fn().mockResolvedValue(true)
            }));

            // Act
            await signup(req, res);

            // Assert
            expect(User.findOne).toHaveBeenCalledWith({ email: 'new@example.com' });
            expect(bcrypt.hash).toHaveBeenCalledWith('password123', 'salt');
            expect(createToken).toHaveBeenCalledWith(res, 'new_user_id');
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({
                _id: 'new_user_id',
                username: 'New User',
                email: 'new@example.com',
                isAdmin: false
            });
        });

        it('should return 400 if user already exists', async () => {
            // Arrange
            req.body = {
                username: 'Existing User',
                email: 'existing@example.com',
                password: 'password123'
            };

            User.findOne.mockResolvedValue({ 
                _id: 'existing_id', 
                email: 'existing@example.com' 
            });

            // Act
            await signup(req, res);

            // Assert
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.send).toHaveBeenCalledWith('User already exists!');
        });
    });
});
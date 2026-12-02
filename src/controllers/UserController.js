import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";

class UserController {
    async register(req, res) {
        try {
            const { firstName, lastName, email, password } = req.body

            if (!email || !password) {
                return res.status(400).json({ message: "Email и пароль обязательны для заполнения" })
            }

            const user = await User.findOne({ email })

            if (user) {
                return res.status(400).json({ message: "Такая почта уже существует" })
            }

            const hash = await passwordService.hashPassword(password)


            const newUser = await User.create({ firstName, lastName, email, password: hash });

            const token = tokenService.generateToken(newUser._id);

            return res.status(201).json({
                token, 
                user: {
                    id: newUser._id,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    email: newUser.email,
                    role: newUser.role
                }
            });
        } catch (err) {
            res.status(500).json({ message: "Ошибка при регистрации", err })
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ message: "Email и пароль обязательны для заполнения" })
            }

            const user = await User.findOne({ email }).select("+password")

            if (!user) {
                return res.status(400).json({ message: "Такой почты не существует" })
            }

            const isPassword = await passwordService.comparePassword(password, user.password);

            if (!isPassword) {
                return res.status(400).json({ message: "Неверные данные" });
            }

            const token = tokenService.generateToken(user._id);

            return res.status(200).json({
                token, 
                user: {
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (err) {
            res.status(500).json({ message: "Ошибка при авторизации", err });
        }
    }

    async getMe(req, res) {
        const {_id, firstName, lastName, email, role} = req.user;

        res.json({id: _id, firstName, lastName, email, role});
    }

    async changeMe(req, res) {
        try {
            const { _id } = req.user;
            const { firstName, lastName, email, password, role } = req.body;

            const updatedUserData = {}

            const isUserExist = await User.findById(_id);

            if (!isUserExist) {
                return res.status(404).json({ message: "Такого пользователя не существует" });
            }

            if (firstName) {
                updatedUserData.firstName = firstName;
            }

            if (lastName) {
                updatedUserData.lastName = lastName;
            }

            if (email) {
                const isEmailTaken = await User.findOne({ email, _id: { $ne: _id } });

                if (isEmailTaken) {
                    return res.status(400).json({ message: "Такой почты не существует" });
                }
                
                updatedUserData.email = email;
            }

            if (password) {
                const newPasswordHash = await passwordService.hashPassword(password);

                updatedUserData.password = newPasswordHash;
            }

            const updatedUser = await User.findByIdAndUpdate(_id, updatedUserData, { new: true });

            const token = tokenService.generateToken(updatedUser._id);

            return res.status(200).json({
                token, 
                user: {
                    id: updatedUser._id,
                    firstName: updatedUser.firstName,
                    lastName: updatedUser.lastName,
                    email: updatedUser.email,
                    role: updatedUser.role
                }
            });
        } catch (err) {
            return res.status(500).json({ message: "Ошибка при обновлении профиля", err })
        }
    }
}

export default new UserController();
import { users } from "../users";

export const getAllUsers = (req, res) => {
    res.json(users);
};

export const getUserById = (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

export const signUpUser = (req, res) => {
    const newUser = req.body;
    
    users.push(newUser);
    res.status(201).json(newUser);
};
export const signInUser = (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ message: 'Sign-in successful', user });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }   
};

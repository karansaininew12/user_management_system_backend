const User = require('../models/user');
const { Op } = require('sequelize');

// List users with pagination and search functionality
exports.listUsers = async (req, res) => {
    const { page = 1, limit = 10, search = '' } = req.query;

    try {
        const users = await User.findAndCountAll({
            where: {
                [Op.or]: [
                    { username: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } }
                ]
            },
            limit: limit,
            offset: (page - 1) * limit
        });

        res.status(200).json({
            total: users.count,
            totalPages: Math.ceil(users.count / limit),
            currentPage: page,
            users: users.rows
        });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving users', error });
    }
};
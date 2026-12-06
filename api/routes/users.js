const express = require('express');
let router = express.Router();

const mongoose = require('mongoose');
const User = require('../models/user');

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


router.get('/', (req, res, next) => {
    User.find()
        .exec()
        .then(docs => {
            res.status(200).json({
                message: "users retrived successfully",
                count: docs.length,
                teams: docs.map(doc => {
                    return {
                        _id: doc.id,
                        email: doc.email
                    }
                })
            });
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        });
});

//create a new user
router.post('/signup', (req, res, next) => {
    User.find({ email: req.body.email })
        .exec()
        .then(doc => {
            if (doc.length >= 1) {
                return res.status(409).json({
                    message: "email already exists"
                });
            } else {
                bcrypt.hash(req.body.password, 10, (err, hash) => {
                    if (err) {
                        return res.status(500).json({
                            error: err
                        });
                    } else {
                        let user = new User({
                            _id: mongoose.Types.ObjectId(),
                            email: req.body.email,
                            password: hash
                        });

                        user.save()
                            .then(result => {
                                console.log(result)
                                res.status(201).json({
                                    message: "user created successfully"
                                });
                            })
                            .catch(err => {
                                console.log(err);
                                res.status(500).json({
                                    error: err
                                });
                            });
                    }
                });
            }
        });
});

router.post('/login', (req, res, next) => {
    User.find({
        email: req.body.email
    }).exec()
        .then(doc => {
            if (doc.length < 1) {
                return res.status(401).json({
                    message: "authorization failed"
                });
            }
            bcrypt.compare(req.body.password, doc[0].password, (err, result) => {
                if (err) {
                    return res.status(401).json({
                        message: "authorization failed"
                    });
                }
                if (result) {
                    const token = jwt.sign(
                        {
                            user_id: doc[0]._id,
                            email: doc[0].email                        
                        },
                        process.env.JWT_KEY,
                        {
                            expiresIn: "1h"
                        }
                    );
                    return res.status(200).json({
                        message: "authorization successful",
                        token: token
                    });
                } else {
                    return res.status(401).json({
                        message: "authorization failed"
                    });
                }
            })
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        });
})

router.delete('/:user_id', (req, res, next) => {
    const user_id = req.params.user_id;

    Team
        .deleteOne({ _id: user_id })
        .exec()
        .then(result => {
            res.status(200).json({
                message: "user deleted successfully"
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

module.exports = router;
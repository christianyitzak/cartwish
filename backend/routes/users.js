const express = require('express')
const router = express.Router()

const User = require('../models/users')

router.post('/', async (req, res) => {
  const { name, email, password, deliveryAddress } = req.body
  const user = await User.findOne({ email })

  if (user) {
    return res.status(400).json({
      message: 'User already exist.'
    })
  }

  const newUser = new User({
    name,
    email,
    password,
    deliveryAddress
  })

  await newUser.save()
  res.status(201).json(newUser)
})

module.exports = router
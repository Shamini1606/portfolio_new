const express = require('express')
const router = express.Router()

// GET all projects
router.get('/', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Portfolio Website',
      tech: ['React', 'Tailwind', 'Node'],
    },
  ])
})

module.exports = router

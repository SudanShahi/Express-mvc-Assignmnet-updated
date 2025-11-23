const express = require('express');
const app = express();
app.use(express.json());

// HOME ROUTE - always responds
app.get('/', (req, res) => {
  res.send('Express server is alive!');
});

// Listen
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
// Importing and using user router
const userRouter = require('./api/routes/user-router');
app.use('/users', userRouter);
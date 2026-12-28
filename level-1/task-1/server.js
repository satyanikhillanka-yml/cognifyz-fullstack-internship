const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
  res.render('index');
});

app.post('/submit', (req, res) => {
  const { name, email, role } = req.body;
  res.render('result', { name, email, role });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
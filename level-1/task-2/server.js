const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));


const submissions = [];
const allowedTracks = [
  'Full Stack Development',
  'Frontend Development',
  'Backend Development',
];

app.get('/', (req, res) => {
  res.render('index', {
    errors: [],
    formData: {},
    count: submissions.length,
  });
});

app.post('/submit', (req, res) => {
  const { name, email, age, phone, role, bio, terms } = req.body;
  const errors = [];

  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim();
  const cleanPhone = (phone || '').trim();
  const cleanBio = (bio || '').trim();
  const parsedAge = Number(age);

  if (cleanName.length < 3) {
    errors.push('Full name must be at least 3 characters long.');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(cleanEmail)) {
    errors.push('Please enter a valid email address.');
  }

  if (!Number.isInteger(parsedAge) || parsedAge < 16 || parsedAge > 100) {
    errors.push('Age must be a whole number between 16 and 100.');
  }

  const phonePattern = /^\d{10}$/;
  if (!phonePattern.test(cleanPhone)) {
    errors.push('Phone number must be exactly 10 digits.');
  }

  if (!allowedTracks.includes(role)) {
    errors.push('Please select a valid internship track.');
  }

  if (cleanBio.length < 10 || cleanBio.length > 200) {
    errors.push('Short bio must be between 10 and 200 characters.');
  }

  if (terms !== 'on') {
    errors.push('You must agree to the internship guidelines.');
  }

  if (errors.length > 0) {
    return res.status(400).render('index', {
      errors,
      formData: req.body,
      count: submissions.length,
    });
  }

  submissions.push({
    id: submissions.length + 1,
    name: cleanName,
    email: cleanEmail,
    age: parsedAge,
    phone: cleanPhone,
    role,
    bio: cleanBio,
    submittedAt: new Date().toLocaleString(),
  });

  res.redirect('/submissions');
});

app.get('/submissions', (req, res) => {
  res.render('submissions', { submissions });
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
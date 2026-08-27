const express = require('express');
const connectDB = require('./connect');
const path = require('path');
const urlRoutes = require('./routes/url');
const staticRoutes = require('./routes/staticRouter');
const userRoutes = require('./routes/user');
const Url = require('./models/url');
const cookieParser = require('cookie-parser');
const { restrictToLoginUsersOnly, checkAuth } = require('./middlewares/auth');

const port = 3000;
const app = express();

connectDB('mongodb://localhost/short-url');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/url', restrictToLoginUsersOnly, urlRoutes);
app.use('/user', userRoutes);
app.use('/', checkAuth, staticRoutes);

app.get('/test', async (req, res) => {
  const urls = await Url.find({});
  return res.render('home', { urls });
});

app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  const urlEntry = await Url.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { returnDocument: 'after' }
  );

  if (!urlEntry) {
    return res.status(404).json({ error: 'Short URL not found' });
  }

  return res.redirect(urlEntry.redirectUrl);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
if (process.env.NODE_ENV != 'production') {
  require('dotenv').config();
}
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Pantry = require('./models/pantry.js');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const wrapAsync = require('./utils/wrapAsync.js');
const ExpressError = require('./utils/ExpressError.js');
const axios = require('axios');
const pantryRouter = require('./routes/pantry.js');
const userRouter = require('./routes/user.js');
const shoplistRouter = require('./routes/shopList.js');
const suggestionRouter = require('./routes/suggestion.js');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');
const MONGO_URL = 'mongodb://127.0.0.1:27017/pantrypulse';
const { expiryNotifications } = require('./middleware.js');

const db_url = process.env.DB_URL;
main()
  .then(() => {
    console.log('Connected to DB');
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  mongoose.connect(db_url);
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, '/public')));

const store = MongoStore.create({
  mongoUrl: db_url,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 60 * 60,
});

store.on('error', (err) => {
  console.log('Session store error', err);
});
const sessionOptions = {
  store: store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(expiryNotifications);

app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currUser = req.user;
  next();
});

app.get('/', (req, res) => {
  res.redirect('/pantry');
});

app.use('/', userRouter);
app.use('/pantry/shoplist', shoplistRouter);
app.use('/pantry/foodsuggestions', suggestionRouter);
app.use('/pantry', pantryRouter);

app.all('/{*splat}', (req, res, next) => {
  next(new ExpressError(404, 'Page not found!!'));
});
//error handling
app.use((err, req, res, next) => {
  let { status = 500, message = 'Something went wrong' } = err;
  if (res.headersSent) {
    return next(err);
  }
  res.status(status).render('./error.ejs', { message });
});
app.listen(8080, () => {
  console.log('Connection successful, App listening on Port 8080.');
});

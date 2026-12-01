const express = require('express');
const router = express.Router();
const passport = require('passport');

const { isLoggedIn, saveRedirectUrl } = require('../middleware.js');
const userController = require('../controllers/user.js');

router.route('/signup').get(userController.signupForm).post(userController.signup);

router
  .route('/login')
  .get(userController.loginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate('local', { failureFlash: true, failureRedirect: '/login' }),
    userController.login,
  );

router.get('/logout', userController.logout);

router.post('/sound-preference', isLoggedIn, userController.soundPreference);
module.exports = router;

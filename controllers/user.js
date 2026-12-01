const User = require('../models/user.js');

module.exports.signupForm = (req, res) => {
  res.render('./users/signUp.ejs');
};

module.exports.signup = async (req, res) => {
  try {
    const { name, email, username, password } = req.body;
    const newUser = new User({ name, email, username });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash('success', 'Welcome to PantryPulse!');
      res.redirect('/pantry/dashboard');
    });
  } catch (e) {
    console.log(e);
    req.flash('error', e.message);
    res.redirect('/signup');
  }
};

module.exports.loginForm = (req, res) => {
  res.render('./users/login.ejs');
};

module.exports.login = async (req, res) => {
  req.flash('success', 'Welcom back!');
  let redirectUrl = res.locals.redirectUrl || '/pantry/dashboard';
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
    }
    req.flash('success', "You're logged out");
    res.redirect('/pantry');
  });
};

module.exports.soundPreference = async (req, res) => {
  const { enabled } = req.body;

  req.user.soundNotifications = enabled;

  await req.user.save();

  res.json({
    success: true,
    soundEnabled: req.user.soundNotifications,
  });
};

// module.exports.soundPreference = async (req, res) => {
//   try {
//     console.log('Sound preference controller called');
//     console.log('Request body:', req.body);
//     console.log('Logged-in user:', req.user?._id);

//     const { enabled } = req.body;

//     if (typeof enabled !== 'boolean') {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid sound preference value.',
//       });
//     }

//     req.user.soundNotifications = enabled;

//     await req.user.save();

//     console.log('Sound preference saved:', req.user.soundNotifications);

//     res.json({
//       success: true,
//       soundEnabled: req.user.soundNotifications,
//     });
//   } catch (err) {
//     console.error('Sound preference controller error:', err);

//     res.status(500).json({
//       success: false,
//       message: 'Unable to update sound preference.',
//     });
//   }
// };

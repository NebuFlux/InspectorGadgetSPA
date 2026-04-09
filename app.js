const createError = require('http-errors');
const express = require('express');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
// Wire up environment secrets
require('dotenv').config();

// Router
const apiRouter = require('./app_api/routes/index');

// Wire in authentication module
const passport = require('passport');
require('./app_api/config/passport');

// Database
require('./app_api/models/db');


const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Initialize Passport for authentication
app.use(passport.initialize());

// Enable CORS
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGINS);
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Credentials', 'true');
  next();
});

// API routes
app.use('/api', apiRouter);

// Static file routes from Angular
const path = require('path');
const distPath = path.join(__dirname, 'SPA/dist/inspector-gadget-spa/browser');
app.use(express.static(distPath));
app.get('*', (req,res) =>{
  res.sendFile(path.join(distPath, 'index.thml'));
})

// Catch unauthorized error and create 401
app.use((err, req, res, next) => {
  if(err.name === 'UnauthorizedError') {
    res.status(401)
      .json({"message": err.name + ": " + err.message});
  }

  next(err);
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json({"message": err.message});
});

module.exports = app;

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var svgRouter = require('./routes/svg');
var app = express();

// 模板引擎
app.engine('html', require('express-art-template'));
app.set('view engine', 'html');

app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  duration: 30 * 60 * 1000,
  activeDuration: 5 * 60 * 1000
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false, limit: '500mb' }));
app.use(cookieParser());
app.use('/public', express.static(path.join(__dirname, 'public')))
app.use(express.static(path.join(__dirname, 'public')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/lib', svgRouter);


app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.json({
    code: err.status || 500,
    msg: "访问出错"
  });
});

module.exports = app;

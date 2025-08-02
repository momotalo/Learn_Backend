var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var shopRouter = require('./routes/shops');
var loginRouter = require('./routes/login');

let tokenVerify = require('./middlewares/tokenHandle');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', [tokenVerify], usersRouter);

app.use('/shops', function(req, res, next) {
    // ถ้าเป็น GET /shops/ (exact path) ให้ใช้ tokenVerify
    if (req.method === 'GET' && req.path === '/') {
        return tokenVerify(req, res, next);
    }
    // สำหรับ sub paths อื่นๆ ให้ผ่านไปเลย
    next();
}, shopRouter);

app.use('/login', loginRouter);

module.exports = app;

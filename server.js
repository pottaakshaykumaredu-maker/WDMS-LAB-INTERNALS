const express = require('express');
const path = require('path');

const indexRouter = require('./app_server/routes/index');
const academicsRouter = require('./app_server/routes/academics');
const servicesRouter = require('./app_server/routes/services');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'pug');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Expose Bootstrap locally if installed in node_modules
app.use('/vendor/bootstrap', express.static(path.join(__dirname, 'node_modules', 'bootstrap', 'dist')));

// Routes
app.use('/', indexRouter);
app.use('/', academicsRouter);
app.use('/', servicesRouter);

// 404 Error Handler (maintains shared portal layout)
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found | KLConnect',
    statusCode: 404,
    message: 'The page or academic event you requested could not be found.',
    requestedUrl: req.originalUrl
  });
});

// General Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    title: 'Server Error | KLConnect',
    statusCode: 500,
    message: 'An unexpected error occurred while processing your request.'
  });
});

// Only listen locally; Netlify invokes via serverless-http
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`KLConnect running at http://127.0.0.1:${PORT}`);
  });
}

module.exports = app;

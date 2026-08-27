const app = require('./app');

const port = 3000;
app.listen(port, '0.0.0.0', () => {
  //console.log('testing');
  const msg = `Server listening on port ${port}`;
  console.log(msg);
});

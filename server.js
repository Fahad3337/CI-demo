const app = require('./app');

const port = 3000;
app.listen(port, () => {
  //console.log('testing');
  const msg = `Server listening on port ${port}`;
  console.log(msg);
});

const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true,
    customFormatErrorFn: (err) => ({
      message: err.message,
      locations: err.locations,
      path: err.path
    })
  })
);

app.get('/', (req, res) => {
  res.send(
    'Railway Ticket Booking GraphQL API is running. Visit <a href="/graphql">/graphql</a> for GraphiQL.'
  );
});

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});

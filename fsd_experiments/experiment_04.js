/**
 * Experiment 4: Set up a basic GraphQL API using express-graphql
 * Full runnable project folder: ./exp_04_basic_graphql_api
 */

const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

const users = [
  { id: '1', name: 'Aarav', role: 'Student' },
  { id: '2', name: 'Priya', role: 'Developer' }
];

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    hello: String
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User
  }
`);

const root = {
  hello: () => 'Hello World from GraphQL API!',
  users: () => users,
  user: ({ id }) => users.find((u) => u.id === id),
  addUser: ({ name, role }) => {
    const newUser = { id: String(users.length + 1), name, role };
    users.push(newUser);
    return newUser;
  }
};

app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});

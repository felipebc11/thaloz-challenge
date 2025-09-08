import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

type User = {
  id: string;
  name: string;
  email: string;
  age: number;
};

export const database: User[] = [
  {
    id: "1",
    name: "Kate Chopin",
    email: "fakeEmail@email.com",
    age: 26,
  },
  {
    id: "2",
    name: "Felipe Bastos",
    email: "felipeEmail@email.com",
    age: 26,
  },
];

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
  }

  type Query {
    getUser(id: ID!): User
  }

  type Query {
   listUsers(limit: Int): [User!]!
  }
`;

const resolvers = {
  Query: {
    listUsers: (_, args) => database,
    getUser: (_, args: { id: string }) =>
      database.find((user) => user.id === args.id) || `Error: invalid field`,
  },
};

export const graphServer = new ApolloServer({
  typeDefs,
  resolvers,
});

async function runServer() {
  const { url } = await startStandaloneServer(graphServer, {
    listen: { port: 4000 },
  });

  console.log(`🚀  Server ready at: ${url}`);
}

//runServer();

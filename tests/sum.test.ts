import { graphServer, database } from "../src/index";

describe("getUser", () => {
  test("should return null if received an invalid id", async () => {
    const validId = "7";
    const response: any = await graphServer.executeOperation({
      query: `query GetUser($getUserId: ID!) {
                getUser(id: $getUserId) {
                  age
                  email
                  id
                  name
                }
              }
`,
      variables: { getUserId: validId },
    });

    const userFound = response.body.singleResult.data.getUser;

    expect(userFound).toBeNull();
  });

  test("should return the user by id", async () => {
    const validId = "1";
    const response: any = await graphServer.executeOperation({
      query: `query GetUser($getUserId: ID!) {
                getUser(id: $getUserId) {
                  age
                  email
                  id
                  name
                }
              }
`,
      variables: { getUserId: validId },
    });

    const userFound = response.body.singleResult.data.getUser;

    expect(userFound).toEqual({
      id: "1",
      name: "Kate Chopin",
      email: "fakeEmail@email.com",
      age: 26,
    });
  });

  test("Test performance", async () => {
    const validId = "2";
    const start = performance.now();
    const response: any = await graphServer.executeOperation({
      query: `query GetUser($getUserId: ID!) {
                getUser(id: $getUserId) {
                  age
                  email
                  id
                  name
                }
              }
`,
      variables: { getUserId: validId },
    });
    const userFound = response.body.singleResult.data.getUser;

    const elapsed = performance.now() - start;

    expect(elapsed).toBeLessThanOrEqual(100);
    expect(userFound).toEqual({
      id: "2",
      name: "Felipe Bastos",
      email: "felipeEmail@email.com",
      age: 26,
    });
  });
});

describe("listUsers", () => {
  test("should return the user by id", async () => {
    const response: any = await graphServer.executeOperation({
      query: `query ListUsers {
                listUsers {
                  id
                  name
                  email
                  age
                }
              }
`,
      variables: {},
    });

    const users = response.body.singleResult.data.listUsers;

    expect(users).toEqual(database);
  });

  test("Test performance", async () => {
    const start = performance.now();
    const response: any = await graphServer.executeOperation({
      query: `query ListUsers {
                listUsers {
                  id
                  name
                  email
                  age
                }
              }
`,
      variables: {},
    });
    const users = response.body.singleResult.data.listUsers;
    const elapsed = performance.now() - start;

    expect(elapsed).toBeLessThanOrEqual(100);
    expect(users).toEqual(database);
  });
});

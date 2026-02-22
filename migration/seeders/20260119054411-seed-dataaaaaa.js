"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Users", [
      {
        id: 1,
        name: "Parth",
        age: 25,
        email: "parth@example.com",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        name: "Amit",
        age: 28,
        email: "amit@example.com",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        name: "Neha",
        age: 24,
        email: "neha@example.com",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 4,
        name: "Riya",
        age: 22,
        email: "riya@example.com",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 5,
        name: "Kunal",
        age: 30,
        email: "kunal@example.com",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Users", {
      id: [1, 2, 3, 4, 5]
    });
  }
};

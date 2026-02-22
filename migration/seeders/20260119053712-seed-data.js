"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Users", [
      {
        id: 1,
        name: "Parth",
        age: 25,
        email: "parth@example.com",
        
      },
      {
        id: 2,
        name: "Amit",
        age: 28,
        email: "amit@example.com",
        
      },
      {
        id: 3,
        name: "Neha",
        age: 24,
        email: "neha@example.com",
       
      },
      {
        id: 4,
        name: "Riya",
        age: 22,
        email: "riya@example.com",

      },
      {
        id: 5,
        name: "Kunal",
        age: 30,
        email: "kunal@example.com",
  
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Users", {
      id: [1, 2, 3, 4, 5]
    });
  }
};

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("Users", "email", {
      type: Sequelize.STRING,
      unique: true
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn("Users", "email");
  }
};
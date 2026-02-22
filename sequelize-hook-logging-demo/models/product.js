const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Product extends Model {}

  Product.init(
    {
      name: DataTypes.STRING,
      price: DataTypes.INTEGER
    },
    {
      sequelize,
      modelName: "Product",
      tableName: "products",
      paranoid: true, // 👈 soft delete

      hooks: {
        beforeDestroy(product) {
          console.log(
            `🗑️ Product deleted (soft): ${product.name}, price: ${product.price}`
          );
        },

        afterCreate(product) {
          console.log(
            `✅ Product created: ${product.name}, price: ${product.price}`
          );
        }
      }
    }
  );

  return Product;
};

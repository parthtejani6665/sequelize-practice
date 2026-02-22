const { Sequelize } = require("sequelize");
const config = require("./config/config.json").development;

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const Product = require("./models/product")(sequelize);

async function runTest() {
  await sequelize.authenticate();

  // CREATE
  const product = await Product.create({
    name: "Laptop",
    price: 50000
  });

  // DELETE (SOFT)
  await product.destroy();

  console.log("Done");
}

runTest();

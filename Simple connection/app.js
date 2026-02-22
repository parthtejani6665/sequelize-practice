const { sequelize, User, Post, Comment } = require("./models/index");

async function test() {
  await sequelize.sync({ force: false });
  
  const user = await User.create({ name: "John", email: "john@example.com", age: 30 });
  await Post.create({ title: "Hello", content: "World", userId: user.id });
  
  const data = await User.findByPk(user.id, { include: [Post, Comment] });
  console.log(JSON.stringify(data, null, 2));
  
  await sequelize.close();
}

test().catch(console.error);

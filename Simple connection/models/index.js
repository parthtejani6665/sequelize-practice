const sequelize = require("../config/database");
const User = require("./user");
const Post = require("./Post");
const Comment = require("./Comment");
const Category = require("./Category");
const Tag = require("./Tag");

// 1. User → Post (One-to-Many)
User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

// 2. Post → Comment (One-to-Many)
Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

// 3. User → Comment (One-to-Many)
User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

// 4. Category → Post (One-to-Many)
Category.hasMany(Post, { foreignKey: "categoryId" });
Post.belongsTo(Category, { foreignKey: "categoryId" });

// Post has many Tags through PostTag junction table
Post.belongsToMany(Tag, {
  through: "PostTag",
  foreignKey: "postId",
  otherKey: "tagId"
});

// Tag has many Posts through PostTag junction table
Tag.belongsToMany(Post, {
  through: "PostTag",
  foreignKey: "tagId",
  otherKey: "postId"
});

// User can follow other Users 
User.belongsToMany(User, {
  through: "Followers",
  as: "followers",
  foreignKey: "followerId",
  otherKey: "followingId"
});

User.belongsToMany(User, {
  through: "Followers",
  as: "following",
  foreignKey: "followingId",
  otherKey: "followerId"
});

// Comment can have replies to other Comments 
Comment.hasMany(Comment, {
  as: "replies",
  foreignKey: "parentCommentId",
  onDelete: "CASCADE"
});

Comment.belongsTo(Comment, {
  as: "parentComment",
  foreignKey: "parentCommentId"
});

// Category can have sub-categories 
Category.hasMany(Category, {
  as: "subcategories",
  foreignKey: "parentCategoryId",
  onDelete: "CASCADE"
});

Category.belongsTo(Category, {
  as: "parentCategory",
  foreignKey: "parentCategoryId"
});

module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  Category,
  Tag
};

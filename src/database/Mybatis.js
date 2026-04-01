const path = require("path");
const mybatisMapper = require("mybatis-mapper");

mybatisMapper.createMapper([
  path.resolve(__dirname, "mapper/adminMapper.xml"),
  path.resolve(__dirname, "mapper/fileMapper.xml"),
  path.resolve(__dirname, "mapper/userMapper.xml"),
  path.resolve(__dirname, "mapper/productMapper.xml"),
  path.resolve(__dirname, "mapper/categoryMapper.xml"),
  path.resolve(__dirname, "mapper/branchMapper.xml"),
  path.resolve(__dirname, "mapper/bannerMapper.xml"),
]);

const Query = (nameSpace, sqlID, params) => {
  return mybatisMapper.getStatement(nameSpace, sqlID, params, {
    language: "sql",
    indent: " ",
  });
};

module.exports = Query;

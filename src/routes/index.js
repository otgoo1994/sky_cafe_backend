const express = require("express");
const router = express.Router();

const user = require("./user");
const admin = require("./admin");
const common = require("./common");

if (process.env.NODE_ENV !== "production") {
  const morgan = require("morgan");
  router.use(morgan("dev"));
}

router.use("/user", user);
router.use("/admin", admin);
router.use("/common", common);

module.exports = router;

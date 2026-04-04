const express = require("express");
const router = express.Router();

const controller = require("../controller/admin");
const fileUpload = require("../middleware/FileUpload");

router.post("/login", controller.login);
router.post("/register", controller.register);
router.post("/product", fileUpload.uploadSingle(), controller.addProduct);
router.post("/set", fileUpload.uploadSingle(), controller.addSet);
router.post("/branch", fileUpload.uploadSingle(), controller.addBranch);
router.delete("/branch", controller.deleteBranch);
router.post("/category", controller.addCategory);
router.delete("/category", controller.deleteCategory);
router.post("/banner", fileUpload.uploadSingle(), controller.addBanner);

module.exports = router;

const express = require("express");
const router = express.Router();

const controller = require("../controller/admin");
const fileUpload = require("../middleware/FileUpload");

router.post("/login", controller.login);
router.post("/register", controller.register);
router.post("/product", fileUpload.uploadSingle(), controller.addProduct);
router.post("/set", fileUpload.uploadSingle(), controller.addSet);
router.post("/branch", fileUpload.uploadSingle(), controller.addBranch);
router.post("/category", controller.addCategory);
router.post("/banner", fileUpload.uploadSingle(), controller.addBanner);

//delete
router.delete("/category/:seq", controller.deleteCategory);
router.delete("/branch/:seq", controller.deleteBranch);
router.delete("/branch/:seq", controller.deleteBranch);
router.delete("/product/:seq", controller.deleteProduct);
router.delete("/set/:seq", controller.deleteSetProduct);

//update
router.put("/product", fileUpload.uploadSingle(), controller.updateProduct);
router.put("/set", fileUpload.uploadSingle(), controller.updateSetProduct);
router.put("/category", controller.updateCategory);
router.put("/banner", fileUpload.uploadSingle(), controller.updateBanner);
router.put("/branch", fileUpload.uploadSingle(), controller.updateBranch);

module.exports = router;

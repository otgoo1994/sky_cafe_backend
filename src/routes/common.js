const express = require("express");
const router = express.Router();

const controller = require("../controller/CommonController");

router.get("/download/:fileId", controller.download);
router.get("/product/:seq?", controller.getProducts);
router.get("/set/product/:seq?", controller.getSetProducts);
router.get("/category", controller.getCategoryList);
router.get("/branch", controller.getBranchLocations);
router.get("/banner", controller.getBanners);

module.exports = router;

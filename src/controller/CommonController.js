const path = require("path");
const fs = require("fs");
const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "common controller" });

const RequestData = require("../common/RequestData");
const ResponseData = require("../common/ResponseData");
const { RESPONSE_CODE, RESPONSE_FIELD } = require("../common/ResponseConst");

const fileUpload = require("../middleware/FileUpload");
const baseDir = path.resolve(process.env.UPLOAD_DIR) + "/";

const FileModel = require("../model/FileModel");
const ProductModel = require("../model/ProductModel");
const CategoryModel = require("../model/CategoryModel");
const BranchModel = require("../model/BranchModel");
const BannerModel = require("../model/BannerModel");

const { DB_FIELD_NAME } = require("../common/Constant");

const upload = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    await fileUpload(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
      } else {
        const result = FileModel.insertFile(requestData);

        if (result) {
          responseData.setDataValue(RESPONSE_FIELD.DATA, res.req.files);
          responseData.setResponseCode(RESPONSE_CODE.SUCCESS);
        } else {
          responseData.setResponseCode(RESPONSE_CODE.DB_ERROR);
        }
      }
    });
  } catch (e) {
    Logger.debug(e);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const download = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  const directoryPath = baseDir;

  const fileId = req.params.fileId;

  await requestData.start(true);

  const file = await FileModel.loadFile(requestData, fileId);
  try {
    if (file.length > 0) {
      if (file[0].file_name) {
        const rs = fs.createReadStream(directoryPath + file[0].file_name);
        res.setHeader(
          "Content-Disposition",
          'attachment;filename="' + file[0].original_file_name + '"',
        );
        rs.pipe(res);
        await requestData.end(responseData.isSuccess());
      } else {
        await requestData.error();
        responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
        await requestData.end(responseData.isSuccess());
        res.send(responseData);
      }
    } else {
      await requestData.error();
      responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
      await requestData.end(responseData.isSuccess());
      res.send(responseData);
    }
  } catch (e) {
    Logger.debug(e);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const getProducts = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);
  try {
    await requestData.start(true);

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, req.params.seq);
    const products = await ProductModel.getProduct(requestData);

    responseData.setDataValue(RESPONSE_FIELD.DATA, products);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const getSetProducts = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);
  try {
    await requestData.start(true);

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, req.params.seq);
    const products = await ProductModel.getSetProducts(requestData);

    const map = {};

    products.forEach((r) => {
      if (!map[r.seq]) {
        map[r.seq] = {
          seq: r.seq,
          name: r.name,
          set_id: r.set_id,
          price: r.price,
          file: r.file,
          categoryId: r.category_id,
          ingredients: r.ingredients,
          description: r.description,
          items: [],
        };
      }

      if (r.child_seq) {
        map[r.seq].items.push({
          seq: r.child_seq,
          name: r.child_name,
          file: r.child_file,
          price: r.child_price,
          categoryId: r.category_id,
          ingredients: r.child_ingredients,
          description: r.child_description,
        });
      }
    });

    responseData.setDataValue(RESPONSE_FIELD.DATA, Object.values(map));
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const getCategoryList = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);
  try {
    await requestData.start(true);

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, req.params.seq);
    const products = await CategoryModel.getCategory(requestData);

    responseData.setDataValue(RESPONSE_FIELD.DATA, products);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const getBranchLocations = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);
  try {
    await requestData.start(true);

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, req.params.seq);
    const branches = await BranchModel.getBranch(requestData);

    responseData.setDataValue(RESPONSE_FIELD.DATA, branches);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const getBanners = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);
  try {
    await requestData.start(true);

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, req.params.seq);
    const banners = await BannerModel.getBanner(requestData);

    responseData.setDataValue(RESPONSE_FIELD.DATA, banners);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

module.exports = {
  upload,
  download,
  getProducts,
  getSetProducts,
  getCategoryList,
  getBranchLocations,
  getBanners,
};

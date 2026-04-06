const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "user controller" });
const JWT = require("../lib/jwt");
const Utils = require("../lib/utils");
const bcrypt = require("bcrypt");

const multer = require("multer");
const path = require("path");

const PayloadData = require("../common/PayloadData");

const RequestData = require("../common/RequestData");
const ResponseData = require("../common/ResponseData");

const { DB_FIELD_NAME } = require("../common/Constant");
const { RESPONSE_CODE, RESPONSE_FIELD } = require("../common/ResponseConst");

const AdminModel = require("../model/AdminModel");
const FileModel = require("../model/FileModel");
const ProductModel = require("../model/ProductModel");
const branchModel = require("../model/BranchModel");
const CategoryModel = require("../model/CategoryModel");
const BannerModel = require("../model/BannerModel");

const login = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [DB_FIELD_NAME.EMAIL, DB_FIELD_NAME.PASSWORD];
    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    let userInfo = await AdminModel.getAdminByEmail(
      requestData,
      requestData.getBodyValue(DB_FIELD_NAME.EMAIL),
    );

    let password = requestData.getBodyValue(DB_FIELD_NAME.PASSWORD);

    const dbPassword = userInfo[DB_FIELD_NAME.PASSWORD];
    const salt = userInfo[DB_FIELD_NAME.SALT];

    password = await bcrypt.hash(password, salt);

    if (password !== dbPassword) {
      return responseData.setResponseCode(RESPONSE_CODE.WRONG_PASSWORD);
    }

    let payload = new PayloadData();
    payload.loadObject(userInfo);

    const payloadObject = payload.getObject();
    const token = JWT.getJWTToken(payloadObject);
    userInfo["token"] = token;
    responseData.setDataValue(RESPONSE_FIELD.DATA, userInfo);
  } catch (e) {
    console.log(e);

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const register = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.EMAIL,
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.PHONE,
      DB_FIELD_NAME.PASSWORD,
    ];
    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    let userInfo = await AdminModel.getAdminByEmail(
      requestData,
      requestData.getBodyValue(DB_FIELD_NAME.EMAIL),
    );

    if (userInfo) {
      return responseData.setResponseCode(RESPONSE_CODE.ID_DUPLICATE);
    }

    await AdminModel.addNewAdmin(requestData);
  } catch (e) {
    console.log(e, "====");

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const addSet = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.PRICE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.CATEGORY_ID,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList) || !req.file) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    requestData.setBodyValue("file", req.file);
    const fileResult = await FileModel.insertFile(requestData);

    if (!fileResult) {
      responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
    }

    requestData.setBodyValue("file_seq", fileResult[0].insertId);
    requestData.setBodyValue(
      "fileName",
      requestData.getBodyValue("file").filename,
    );

    const result = await ProductModel.addSet(requestData);
    requestData.setBodyValue(DB_FIELD_NAME.SET_ID, result);
    await ProductModel.addConnections(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const updateProduct = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.SEQ,
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.INGREDIENTS,
      DB_FIELD_NAME.PRICE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.CATEGORY_ID,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    if (req.file) {
      // delete old image
      const product = await ProductModel.getProduct(requestData);
      if (product.length <= 0) {
        return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
      }
      await FileModel.deleteFile(requestData, product[0].file);

      // add new image
      requestData.setBodyValue("file", req.file);
      const fileResult = await FileModel.insertFile(requestData);
      if (!fileResult) {
        responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
      }

      requestData.setBodyValue("file_seq", fileResult[0].insertId);
      requestData.setBodyValue(
        "fileName",
        requestData.getBodyValue("file").filename,
      );
    }
    await ProductModel.updateProduct(requestData);
  } catch (e) {
    console.log(e, "===err");

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const updateCategory = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [DB_FIELD_NAME.SEQ, DB_FIELD_NAME.NAME];
    console.log("=====aaaa");

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);
    await CategoryModel.updateCategory(requestData);
  } catch (e) {
    console.log(e, "====err");

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const updateSetProduct = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.SEQ,
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.PRICE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.CATEGORY_ID,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    if (req.file) {
      // delete old image
      const product = await ProductModel.getSetProducts(requestData);
      if (product.length <= 0) {
        return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
      }
      await FileModel.deleteFile(requestData, product[0].file);

      // add new image
      requestData.setBodyValue("file", req.file);
      const fileResult = await FileModel.insertFile(requestData);
      if (!fileResult) {
        responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
      }

      requestData.setBodyValue("file_seq", fileResult[0].insertId);
      requestData.setBodyValue(
        "fileName",
        requestData.getBodyValue("file").filename,
      );
    }
    await ProductModel.updateSetProduct(requestData);
    requestData.setBodyValue(
      DB_FIELD_NAME.SET_ID,
      requestData.getBodyValue(DB_FIELD_NAME.SEQ),
    );
    await ProductModel.addConnections(requestData);
  } catch (e) {
    console.log(e, "===err");

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const addProduct = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.INGREDIENTS,
      DB_FIELD_NAME.PRICE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.CATEGORY_ID,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList) || !req.file) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    requestData.setBodyValue("file", req.file);
    const fileResult = await FileModel.insertFile(requestData);

    if (!fileResult) {
      responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
    }
    requestData.setBodyValue("file_seq", fileResult[0].insertId);
    requestData.setBodyValue(
      "fileName",
      requestData.getBodyValue("file").filename,
    );

    await ProductModel.addProduct(requestData);
  } catch (e) {
    console.log(e, "====err");

    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const updateBranch = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.SEQ,
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.ADDRESS,
      DB_FIELD_NAME.FIRST_DAY_OF_WORK,
      DB_FIELD_NAME.LAST_DAY_OF_WORK,
      DB_FIELD_NAME.START_WORK_TIME,
      DB_FIELD_NAME.END_WORK_TIME,
      DB_FIELD_NAME.PHONE,
      DB_FIELD_NAME.LINK,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    if (req.file) {
      // delete old image
      const branch = await branchModel.getBranch(requestData);
      if (branch.length <= 0) {
        return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
      }
      await FileModel.deleteFile(requestData, branch[0].file);

      // add new image
      requestData.setBodyValue("file", req.file);
      const fileResult = await FileModel.insertFile(requestData);
      if (!fileResult) {
        responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
      }

      requestData.setBodyValue("file_seq", fileResult[0].insertId);
      requestData.setBodyValue(
        "fileName",
        requestData.getBodyValue("file").filename,
      );
    }

    await branchModel.updateBranch(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const addBranch = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.NAME,
      DB_FIELD_NAME.ADDRESS,
      DB_FIELD_NAME.FIRST_DAY_OF_WORK,
      DB_FIELD_NAME.LAST_DAY_OF_WORK,
      DB_FIELD_NAME.START_WORK_TIME,
      DB_FIELD_NAME.END_WORK_TIME,
      DB_FIELD_NAME.PHONE,
      DB_FIELD_NAME.LINK,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList) || !req.file) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    requestData.setBodyValue("file", req.file);
    const fileResult = await FileModel.insertFile(requestData);

    if (!fileResult) {
      responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
    }
    requestData.setBodyValue("file_seq", fileResult[0].insertId);
    requestData.setBodyValue(
      "fileName",
      requestData.getBodyValue("file").filename,
    );

    await branchModel.addBranch(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const updateBanner = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.SEQ,
      DB_FIELD_NAME.TITLE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.THEME,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    if (req.file) {
      // delete old image
      const banner = await BannerModel.getBanner(requestData);
      if (banner.length <= 0) {
        return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
      }
      await FileModel.deleteFile(requestData, banner[0].file);

      // add new image
      requestData.setBodyValue("file", req.file);
      const fileResult = await FileModel.insertFile(requestData);
      if (!fileResult) {
        responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
      }

      requestData.setBodyValue("file_seq", fileResult[0].insertId);
      requestData.setBodyValue(
        "fileName",
        requestData.getBodyValue("file").filename,
      );
    }

    await BannerModel.updateBanner(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const addBanner = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [
      DB_FIELD_NAME.TITLE,
      DB_FIELD_NAME.DESCRIPTION,
      DB_FIELD_NAME.THEME,
    ];

    if (!requestData.hasAllMandatoryFields(fieldList) || !req.file) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);

    requestData.setBodyValue("file", req.file);
    const fileResult = await FileModel.insertFile(requestData);

    if (!fileResult) {
      responseData.setResponseCode(RESPONSE_CODE.FILE_ERROR);
    }
    requestData.setBodyValue("file_seq", fileResult[0].insertId);
    requestData.setBodyValue(
      "fileName",
      requestData.getBodyValue("file").filename,
    );

    await BannerModel.addBanner(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const deleteProduct = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const seq = req.params.seq;
    if (!seq) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    requestData.setBodyValue(DB_FIELD_NAME.SEQ, seq);

    await requestData.start(true);
    const product = await ProductModel.getProduct(requestData);
    if (product.length <= 0) {
      return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
    }

    await ProductModel.deleteProduct(requestData);
    await FileModel.deleteFile(requestData, product[0].file);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const deleteSetProduct = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const seq = req.params.seq;
    if (!seq) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    requestData.setBodyValue(DB_FIELD_NAME.SEQ, seq);

    await requestData.start(true);
    const product = await ProductModel.getSetProducts(requestData);
    if (product.length <= 0) {
      return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
    }

    await ProductModel.deleteSetProduct(requestData);
    await FileModel.deleteFile(requestData, product[0].file);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const deleteBranch = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const seq = req.params.seq;
    if (!seq) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    requestData.setBodyValue(DB_FIELD_NAME.SEQ, seq);

    await requestData.start(true);
    const branch = await branchModel.getBranch(requestData);
    if (branch.length <= 0) {
      return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
    }

    await branchModel.deleteBranch(requestData);
    await FileModel.deleteFile(requestData, branch[0].file);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }

  const fieldList = [DB_FIELD_NAME.SEQ];
  if (!requestData.hasAllMandatoryFields(fieldList)) {
    return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
  }
};

const deleteBanner = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const seq = req.params.seq;
    if (!seq) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }

    requestData.setBodyValue(DB_FIELD_NAME.SEQ, seq);

    await requestData.start(true);
    const branch = await branchModel.getBranch(requestData);
    if (branch.length <= 0) {
      return responseData.setResponseCode(RESPONSE_CODE.NO_DATA);
    }
    await BannerModel.deleteBanner(requestData);
    await FileModel.deleteFile(requestData, branch[0].file);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }

  const fieldList = [DB_FIELD_NAME.SEQ];
  if (!requestData.hasAllMandatoryFields(fieldList)) {
    return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
  }
};

const addCategory = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const fieldList = [DB_FIELD_NAME.NAME];

    if (!requestData.hasAllMandatoryFields(fieldList)) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    await requestData.start(true);
    await CategoryModel.addCategory(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }
};

const deleteCategory = async (req, res) => {
  let requestData = new RequestData(req);
  let responseData = new ResponseData(requestData);

  try {
    const seq = req.params.seq;
    if (!seq) {
      return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
    }
    requestData.setBodyValue(DB_FIELD_NAME.SEQ, seq);

    await requestData.start(true);
    await CategoryModel.deleteCategory(requestData);
  } catch (e) {
    Logger.error(e.stack);
    await requestData.error();
    responseData.setResponseCode(RESPONSE_CODE.CONTACT_ADMIN);
  } finally {
    await requestData.end(responseData.isSuccess());
    res.send(responseData);
  }

  const fieldList = [DB_FIELD_NAME.SEQ];
  if (!requestData.hasAllMandatoryFields(fieldList)) {
    return responseData.setResponseCode(RESPONSE_CODE.REQUIRED_FIELD);
  }
};

module.exports = {
  login,
  addProduct,
  addSet,
  addBranch,
  addCategory,
  deleteCategory,
  deleteBranch,
  addBanner,
  register,
  deleteBanner,
  deleteProduct,
  deleteSetProduct,
  updateProduct,
  updateSetProduct,
  updateCategory,
  updateBanner,
  updateBranch,
};

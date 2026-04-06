const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "admin model" });

const Query = require("../database/Mybatis");
const path = require("path");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");

const addBanner = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.TITLE]: requestData.getBodyValue(DB_FIELD_NAME.TITLE),
      [DB_FIELD_NAME.DESCRIPTION]: requestData.getBodyValue(
        DB_FIELD_NAME.DESCRIPTION,
      ),
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ),
      [DB_FIELD_NAME.THEME]: requestData.getBodyValue(DB_FIELD_NAME.THEME),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BANNER, "insertBanner", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const updateBanner = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
      [DB_FIELD_NAME.TITLE]: requestData.getBodyValue(DB_FIELD_NAME.TITLE),
      [DB_FIELD_NAME.DESCRIPTION]: requestData.getBodyValue(
        DB_FIELD_NAME.DESCRIPTION,
      ),
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ)
        : null,
      [DB_FIELD_NAME.THEME]: requestData.getBodyValue(DB_FIELD_NAME.THEME),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BANNER, "updateBanner", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const getBanner = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        : null,
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BANNER, "getBanners", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const deleteBanner = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BANNER, "deleteBanner", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  addBanner,
  getBanner,
  deleteBanner,
  updateBanner,
};

const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "admin model" });

const Query = require("../database/Mybatis");
const path = require("path");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");

const addCategory = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
    };
    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.CATEGORY, "insertCategory", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const updateCategory = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
    };
    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.CATEGORY, "updateCategory", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const getCategory = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        : null,
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.CATEGORY, "getCategory", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const deleteCategory = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.CATEGORY, "deleteCategory", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  addCategory,
  getCategory,
  deleteCategory,
  updateCategory,
};

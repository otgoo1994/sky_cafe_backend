const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "admin model" });

const Query = require("../database/Mybatis");
const path = require("path");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");

const addBranch = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
      [DB_FIELD_NAME.ADDRESS]: requestData.getBodyValue(DB_FIELD_NAME.ADDRESS),
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ),
      [DB_FIELD_NAME.FIRST_DAY_OF_WORK]: requestData.getBodyValue(
        DB_FIELD_NAME.FIRST_DAY_OF_WORK,
      ),
      [DB_FIELD_NAME.LAST_DAY_OF_WORK]: requestData.getBodyValue(
        DB_FIELD_NAME.LAST_DAY_OF_WORK,
      ),
      [DB_FIELD_NAME.START_WORK_TIME]: requestData.getBodyValue(
        DB_FIELD_NAME.START_WORK_TIME,
      ),
      [DB_FIELD_NAME.END_WORK_TIME]: requestData.getBodyValue(
        DB_FIELD_NAME.END_WORK_TIME,
      ),
      [DB_FIELD_NAME.PHONE]: requestData.getBodyValue(DB_FIELD_NAME.PHONE),
      [DB_FIELD_NAME.LINK]: requestData.getBodyValue(DB_FIELD_NAME.LINK),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BRANCH, "insertBranch", params);
    console.log(queryString);

    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const updateBranch = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
      [DB_FIELD_NAME.ADDRESS]: requestData.getBodyValue(DB_FIELD_NAME.ADDRESS),
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ)
        : null,
      [DB_FIELD_NAME.FIRST_DAY_OF_WORK]: requestData.getBodyValue(
        DB_FIELD_NAME.FIRST_DAY_OF_WORK,
      ),
      [DB_FIELD_NAME.LAST_DAY_OF_WORK]: requestData.getBodyValue(
        DB_FIELD_NAME.LAST_DAY_OF_WORK,
      ),
      [DB_FIELD_NAME.START_WORK_TIME]: requestData.getBodyValue(
        DB_FIELD_NAME.START_WORK_TIME,
      ),
      [DB_FIELD_NAME.END_WORK_TIME]: requestData.getBodyValue(
        DB_FIELD_NAME.END_WORK_TIME,
      ),
      [DB_FIELD_NAME.PHONE]: requestData.getBodyValue(DB_FIELD_NAME.PHONE),
      [DB_FIELD_NAME.LINK]: requestData.getBodyValue(DB_FIELD_NAME.LINK),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BRANCH, "updateBranch", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const getBranch = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        : null,
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BRANCH, "getBranches", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const deleteBranch = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ),
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.BRANCH, "deleteBranch", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  addBranch,
  getBranch,
  deleteBranch,
  updateBranch,
};

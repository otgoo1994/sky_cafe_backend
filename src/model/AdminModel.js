const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "admin model" });
const bcrypt = require("bcrypt");
const Query = require("../database/Mybatis");
const path = require("path");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");

const getAdminByEmail = async (requestData, email) => {
  try {
    const params = {
      [DB_FIELD_NAME.EMAIL]: email,
    };

    const connection = requestData.getConnection();

    const queryString = Query(NAMESPACE.ADMIN, "getAdminByEmail", params);

    const [dataSet] = await connection.query(queryString);

    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const addNewAdmin = async (requestData) => {
  try {
    const salt = await bcrypt.genSalt(10);
    password = await bcrypt.hash(
      requestData.getBodyValue(DB_FIELD_NAME.PASSWORD),
      salt,
    );

    const params = {
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
      [DB_FIELD_NAME.EMAIL]: requestData.getBodyValue(DB_FIELD_NAME.EMAIL),
      [DB_FIELD_NAME.PHONE]: requestData.getBodyValue(DB_FIELD_NAME.PHONE),
      [DB_FIELD_NAME.PASSWORD]: password,
      [DB_FIELD_NAME.SALT]: salt,
      [DB_FIELD_NAME.PROFILE]: null,
    };

    const connection = requestData.getConnection();

    const queryString = Query(NAMESPACE.ADMIN, "insertAdmin", params);

    const [dataSet] = await connection.query(queryString);

    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const addProductByAdmin = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
      [DB_FIELD_NAME.SET_ID]:
        requestData.getBodyValue(DB_FIELD_NAME.SET_ID) ?? null,
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ),
      [DB_FIELD_NAME.INGREDIENTS]: requestData.getBodyValue(
        DB_FIELD_NAME.INGREDIENTS,
      ),
      [DB_FIELD_NAME.PRICE]: requestData.getBodyValue(DB_FIELD_NAME.PRICE),
      [DB_FIELD_NAME.DESCRIPTION]: requestData.getBodyValue(
        DB_FIELD_NAME.DESCRIPTION,
      ),
      [DB_FIELD_NAME.CATEGORY_ID]: requestData.getBodyValue(
        DB_FIELD_NAME.CATEGORY_ID,
      ),
    };
    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.ADMIN, "insertProduct", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  getAdminByEmail,
  addProductByAdmin,
  addNewAdmin,
};

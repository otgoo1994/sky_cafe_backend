const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "admin model" });

const Query = require("../database/Mybatis");
const path = require("path");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");

const addProduct = async (requestData) => {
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
    const queryString = Query(NAMESPACE.PRODUCT, "insertProduct", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet[DB_RESULT.ROW_FIRST];
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const addSet = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.NAME]: requestData.getBodyValue(DB_FIELD_NAME.NAME),
      [DB_FIELD_NAME.FILE]: requestData.getBodyValue(DB_FIELD_NAME.FILE_SEQ),
      [DB_FIELD_NAME.PRICE]: requestData.getBodyValue(DB_FIELD_NAME.PRICE),
      [DB_FIELD_NAME.DESCRIPTION]: requestData.getBodyValue(
        DB_FIELD_NAME.DESCRIPTION,
      ),
      [DB_FIELD_NAME.CATEGORY_ID]: requestData.getBodyValue(
        DB_FIELD_NAME.CATEGORY_ID,
      ),
    };
    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.PRODUCT, "insertSet", params);
    const [dataSet] = await connection.query(queryString);
    return dataSet.insertId;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const addConnections = async (requestData) => {
  let products = requestData.getBodyValue(DB_FIELD_NAME.PRODUCTS);

  if (typeof products === "string") {
    products = products.split(",").map(Number);
  }

  if (products.length == 0) {
    return false;
  }

  const params = {
    [DB_FIELD_NAME.SET_ID]: requestData.getBodyValue(DB_FIELD_NAME.SET_ID),
    [DB_FIELD_NAME.PRODUCTS]: products,
  };

  const connection = requestData.getConnection();
  const queryString = Query(NAMESPACE.PRODUCT, "insertConnections", params);
  const [dataSet] = await connection.query(queryString);
  return dataSet;
};

const getProduct = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        : null,
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.PRODUCT, "getProduct", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const getSetProducts = async (requestData) => {
  try {
    const params = {
      [DB_FIELD_NAME.SEQ]: requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        ? requestData.getBodyValue(DB_FIELD_NAME.SEQ)
        : null,
    };

    const connection = requestData.getConnection();
    const queryString = Query(NAMESPACE.PRODUCT, "getSets", params);

    const [dataSet] = await connection.query(queryString);
    return dataSet;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  addProduct,
  addSet,
  getProduct,
  getSetProducts,
  addConnections,
};

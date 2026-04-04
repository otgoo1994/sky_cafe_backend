const DB_FIELD_NAME = {
  USER_ID: "user_id",
  USER_NAME: "user_name",
  PASSWORD: "password",
  SALT: "salt",
  EMAIL: "email",
  NAME: "name",
  PRICE: "price",
  CATEGORY_ID: "category_id",
  DESCRIPTION: "description",
  INGREDIENTS: "ingredients",
  SET_ID: "set_id",
  FILE: "file",
  FILE_SEQ: "file_seq",
  SEQ: "seq",
  ADDRESS: "address",
  FIRST_DAY_OF_WORK: "first_day_of_work",
  LAST_DAY_OF_WORK: "last_day_of_work",
  START_WORK_TIME: "start_work_time",
  END_WORK_TIME: "end_work_time",
  PHONE: "phone",
  LINK: "link",
  TITLE: "title",
  THEME: "theme",
  PRODUCTS: "products",
  PROFILE: "profile",
};

const DB_RESULT = {
  ROW_FIRST: 0,
  AFFECTED_ROWS: "affectedRows",
  INSERT_ID: "insertId",
  WARNING_STATUS: "warningStatus",
  ONE: 1,
};

const DB_STATE = {
  CLOSE: 0, // Close
  OPEN: 1, // Open
  LOCK: 2, // Lock
  DELETE: 3, // Delete

  YES: "Y",
  NO: "N",
};

const NUMERIC = {
  ZERO: 0,
  ONE: 1,
  TWO: 2,
};

const DATA_FIELD_NAME = {
  AUTHORIZATION: "authorization",
  BEARER: "Bearer ",
  JWT_DECODE: "jwtDecode",
  TOKEN: "token",
  PAGE: "page",
  PAGE_SIZE: "pageSize",
  SKIP: "pageSkip",

  PAYLOAD: "payload",
  DATA: "data",
  BODY: "body",
};

const NAMESPACE = {
  USER: "userMapper",
  ADMIN: "adminMapper",
  FILE: "fileMapper",
  PRODUCT: "productMapper",
  CATEGORY: "categoryMapper",
  BRANCH: "branchMapper",
  BANNER: "bannerMapper",
};

const PAGING_DEFAULT = {
  [DATA_FIELD_NAME.PAGE]: 1,
  [DATA_FIELD_NAME.PAGE_SIZE]: 10,
};

const DATE_FORMAT = {
  YYYY_MM_DD: "YYYY-MM-DD",
  YYYY_MM_DD_H_MM_SS: "YYYY-MM-DD h:mm:ss",
};

const HTTP_REQUEST = {
  METHOD: "METHOD",
  URL: "URL",
};

module.exports = {
  DB_FIELD_NAME,
  DATA_FIELD_NAME,
  DB_RESULT,
  NUMERIC,
  DB_STATE,
  NAMESPACE,
  PAGING_DEFAULT,
  DATE_FORMAT,
  HTTP_REQUEST,
};

const { getLogger } = require("../lib/logger");
const Logger = getLogger({ title: "file model" });

const Query = require("../database/Mybatis");
const path = require("path");
const fsSync = require("fs");
const fs = require("fs/promises");

const { NAMESPACE, DB_RESULT, DB_FIELD_NAME } = require("../common/Constant");
const { EXPECTATION_FAILED } = require("http-status-codes");

const baseDir = path.resolve(process.env.UPLOAD_DIR) + "/";

const loadFile = async (requestData, id = null) => {
  let fileId = null;

  if (id != null) {
    fileId = id;
  }

  const params = {
    fileId: fileId,
  };

  try {
    const connection = requestData.getConnection();

    const queryString = Query(NAMESPACE.FILE, "getFileById", params);
    const [file] = await connection.query(queryString);

    return file;
  } catch (e) {
    Logger.error(e);
    throw e;
  }
};

const insertFile = async (requestData) => {
  try {
    const fileName = requestData.getBodyValue("file").filename;
    const originalFileName = requestData.getBodyValue("file").originalname;
    const mimeType = requestData.getBodyValue("file").mimetype;
    const size = requestData.getBodyValue("file").size;
    const fileType = requestData.getBodyValue("file").fieldname;
    const fileExt = path.extname(originalFileName).split(".").pop();
    const downloadUrl =
      "/files/download/" + fileName + path.extname(originalFileName);

    const params = {
      fileName: fileName,
      originalFileName: originalFileName,
      mimeType: mimeType,
      size: size,
      fileType: fileType,
      downloadUrl: downloadUrl,
      fileExt: fileExt,
    };

    const connection = requestData.getConnection();

    const queryString = Query(NAMESPACE.FILE, "insert", params);

    const res = await connection.query(queryString);

    return res;
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

const deleteFile = async (requestData, seq) => {
  try {
    const file = await loadFile(requestData, seq);

    if (file.length > 0) {
      const params = {
        [DB_FIELD_NAME.SEQ]: seq,
      };

      const connection = requestData.getConnection();
      const queryString = Query(NAMESPACE.FILE, "deleteFile", params);
      const [dataSet] = await connection.query(queryString);

      const filePath = path.join(process.env.UPLOAD_DIR, file[0].file_name);
      if (fsSync.existsSync(filePath)) {
        await fs.unlink(filePath);
      }

      return dataSet;
    }
  } catch (e) {
    Logger.error(e.stack);
    throw e;
  }
};

module.exports = {
  loadFile,
  insertFile,
  deleteFile,
};

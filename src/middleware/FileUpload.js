const util = require("util");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const moment = require("moment");
const mimeType = require("mime-types");

const uploadDir = path.resolve(process.env.UPLOAD_DIR);

let storage = multer.diskStorage({
  destination: (req, file, callback) => {
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
      console.log("created directory");
    }
    callback(null, uploadDir);
  },
  filename: (req, file, callback) => {
    console.log(file.originalname);
    return callback(null, moment(new Date()).format("YYYYMMDDHHmmss"));
  },
});

const limits = {
  fileSize: 52428800,
};

function _imgFilter(req, file, cb) {
  if (!file.originalname.match(/\.(png|jpeg|jpg|gif)/)) {
    cb(new Error("Only images are allowed"), false);
  }
  cb(null, true);
}

const upload = multer({ storage: storage });
const uploadPicture = multer({ storage: storage, fileFilter: _imgFilter });

module.exports = {
  uploadSingle,
  uploadArray,
  uploadFields,
  uploadProfilePic,
};

function uploadSingle() {
  return upload.single("file");
}

function uploadArray() {
  return upload.array("files", 4);
}

function uploadFields() {
  return upload.fields(
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "gallery",
      maxCount: 5,
    },
  );
}

function uploadProfilePic() {
  return uploadPicture.single("image");
}

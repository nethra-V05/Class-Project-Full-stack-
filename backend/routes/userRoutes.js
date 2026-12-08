const express = require("express")
const router = express.Router();

const {getusers,getuserbyId} = require("../controller/authController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { updateuserprofile, uploadProfilePhoto, getProfilePhoto } = require("../controller/userController");
const upload=require("../middleware/uploadimagemiddleware")


router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.patch("/updatedprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports = router;
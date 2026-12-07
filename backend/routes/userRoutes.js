const express = require("express")
const router = express.Router();

const {getusers,getuserbyId} = require("../controller/authController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { updateuserprofile } = require("../controller/userController");


router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)
router.patch("/updatedprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
module.exports = router;
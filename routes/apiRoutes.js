const express = require("express");
const showController = require("../controllers/showController");
const sendController = require("../controllers/sendController");
const router = express.Router();
router.use(express.json())

router.get("/get", showController)
router.post("/post", sendController)

module.exports = router
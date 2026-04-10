import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import { uploadHandle } from "../controllers/uploadHandle.controller.js";



let router = Router()
router.route('/upload').post(upload.fields([
    {name:"user",maxCount:1},
    {name:"image",maxCount:1},
]),uploadHandle)

export default router


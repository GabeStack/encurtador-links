import { Router } from "express";
import { UrlController } from "./controllers/url_controller.js";

const router = Router();

const urlController = new UrlController();

router.post("/", urlController.shorten);
router.get("/:hash", urlController.redirect);

export { router };
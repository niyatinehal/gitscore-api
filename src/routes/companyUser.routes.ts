import { Router } from "express";
import {
  listCompanyUsers,
  updateCompanyUser,
  deleteCompanyUser,
} from "../controllers/companyUser.controller";
import { companyAuthMiddleware } from "../middleware/companyAuth";

const router = Router();

router.use(companyAuthMiddleware);

router.get("/", listCompanyUsers);
router.patch("/:id", updateCompanyUser);
router.delete("/:id", deleteCompanyUser);

export default router;

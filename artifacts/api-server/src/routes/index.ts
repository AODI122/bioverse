import { Router, type IRouter } from "express";
import healthRouter from "./health";
import topicsRouter from "./topics";
import quizRouter from "./quiz";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/topics", topicsRouter);
router.use("/quiz", quizRouter);

export default router;

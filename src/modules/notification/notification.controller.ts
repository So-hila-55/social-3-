
import { Router } from "express";
import notificationService from "./notification.service";
import { authentication } from "../../common/middleware/authentication";
import { Validation } from "../../common/middleware/validation";
import { listNotificationsSchema, notificationIdSchema } from "./notification.validation";

const router = Router();

router.get("/", authentication, Validation(listNotificationsSchema), notificationService.getMyNotifications);
router.patch("/read-all", authentication, notificationService.markAllAsRead);
router.patch("/:notification_id/read", authentication, Validation(notificationIdSchema), notificationService.markAsRead);

export default router;
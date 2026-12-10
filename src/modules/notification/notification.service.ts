
import type { Request, Response } from "express";
import { NotificationModel } from "../../DB/models/notification.model";
import { AppError } from "../../common/utils/globalErrorHandling";

class NotificationService {
  getMyNotifications = async (req: Request, res: Response) => {
    const me = req.user!._id;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 10, 50);

    const filter: Record<string, unknown> = { recipient_id: me };
    if (req.query.unread === "true") filter.is_read = false;

    const [notifications, unreadCount] = await Promise.all([
      NotificationModel.find(filter)
        .sort({ created_at: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("sender_id", "fName lName profileImage"),
      NotificationModel.countDocuments({ recipient_id: me, is_read: false }),
    ]);

    return res
      .status(200)
      .json({ message: "Done", data: { page, limit, unreadCount, notifications } });
  };

  markAsRead = async (req: Request, res: Response) => {
    const notification = await NotificationModel.findOneAndUpdate(
      { notification_id: req.params.notification_id as string, recipient_id: req.user!._id },
      { is_read: true },
      { new: true }
    );
    if (!notification) throw new AppError("Notification not found", 404);

    return res.status(200).json({ message: "Marked as read", data: { notification } });
  };

  markAllAsRead = async (req: Request, res: Response) => {
    const { modifiedCount } = await NotificationModel.updateMany(
      { recipient_id: req.user!._id, is_read: false },
      { is_read: true }
    );

    return res.status(200).json({ message: "All marked as read", data: { modifiedCount } });
  };
}

export default new NotificationService();
class NotificationService:
    async def send_dashboard_notification(self, title: str, message: str) -> dict:
        return {
            "channel": "dashboard",
            "title": title,
            "message": message,
            "status": "queued",
        }


notification_service = NotificationService()

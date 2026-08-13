from typing import Optional, Dict, Any


class AppError(Exception):
    def __init__(
        self, message: str, details: Optional[Dict[str, Any]] = None, status: int = 400
    ):
        self.message = message
        self.details = details
        self.status = status

        super().__init__(self.message)

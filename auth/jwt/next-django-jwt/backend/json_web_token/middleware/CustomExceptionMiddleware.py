import json
from json_web_token.utils.app_error import AppError  # Adjust import path as needed
from django.http import JsonResponse
from django.conf import (
    settings,
)


class CustomExceptionMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        return response

    def process_exception(self, request, exception):
        if isinstance(exception, AppError):
            # Handle your custom AppError
            return JsonResponse(
                {
                    "error": exception.message,
                    "details": exception.details,
                    "status": exception.status,
                },
                status=exception.status,
            )
            # else:
            # For other unhandled exceptions (e.g., standard Python errors, Django errors)
            # You might want to log these errors for debugging.
            # In production, avoid exposing detailed error messages for security.
            error_message = "An unexpected error occurred."
            error_details = None
            status_code = 500

            if settings.DEBUG:
                # In development, you might want to see the actual error
                import traceback

                error_message = str(exception)
                error_details = (
                    traceback.format_exc().splitlines()
                )  # Get full traceback

            return JsonResponse(
                {
                    "error": error_message,
                    "details": error_details,
                    "status": status_code,
                },
                status=status_code,
            )

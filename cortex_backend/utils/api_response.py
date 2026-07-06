from rest_framework.response import Response
from rest_framework import status

def success_response(message="Success", data=None, status_code=status.HTTP_200_OK):
    """Return a structured JSON success response."""
    return Response({
        "success": True,
        "message": message,
        "response_data": data,
        "errors": None
    }, status=status_code)


def error_response(message="Error", errors=None, status_code=status.HTTP_400_BAD_REQUEST):
    """Return a structured JSON error response."""
    return Response({
        "success": False,
        "message": message,
        "response_data": None,
        "errors": errors
    }, status=status_code)
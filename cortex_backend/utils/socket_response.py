import json

def socket_success_response(data: dict = None, audio=None, message="Success"):
    response = {
        "success": True,
        "message": message,
        "response_data" : data,
        "error" : None
    }
    json_response = json.dumps(response)
    return json_response


def socket_error_response(message="Error", error=None):
    response = {
        "success": False,
        "message": message,
        "response_data" : None,
        "error" : error
    }
    json_response = json.dumps(response)
    return json_response

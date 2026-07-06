from django.shortcuts import render
# from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from userauth.models import User
from .serializers import ChangePasswordSerializer, UserProfileSerializer, UserRegisterSerializer, UserLoginSerializer
from django.contrib.auth import authenticate
from utils.api_response import success_response, error_response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

def generateUserTokens(user, message=None) -> Response:
    """Generate JWT tokens and set them in HttpOnly cookies for given response"""

    refresh = RefreshToken.for_user(user)


    response = success_response(message=message,
                                data={"access_token": str(refresh.access_token),
                                      "user": {
                                          "email": user.email,
                                          "first_name": user.first_name,
                                          "last_name": user.last_name
                                          }
                                    },
                                      status_code=status.HTTP_201_CREATED)
    # Set refresh tokens in HttpOnly cookies
    response.set_cookie(
        key="refresh_token",
        value=str(refresh), # Store refresh token in HttpOnly cookie
        httponly=True,     # JS cannot access
        secure=True,       # HTTPS only
        samesite="Lax",    # or "Strict" / "None"
        max_age=60 * 60 * 24 * 7 * 4 * 3   # approx 3 months lifetime
    )

    return response

class RegisterView(APIView):
    def post(self, request):
        serializer = UserRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) # validate data
        user = serializer.save() # save to db

        responseWithTokenSet = generateUserTokens(user, message="Registration successful")
        return responseWithTokenSet

class LoginView(APIView):
    def post(self, request):
        serializer = UserLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.data.get("email")
        password = serializer.data.get("password")
        user = authenticate(email=email, password=password)

        if user is None:
            return error_response(
                message="Invalid credentials",
                errors= "Email or password is incorrect",
                status_code=status.HTTP_401_UNAUTHORIZED
            )

        responseWithTokensSet = generateUserTokens(user, message="Login successful")
        return responseWithTokensSet
    
class getUserView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure user is authenticated
    def get(self, request):
        user = UserProfileSerializer(request.user)
        user_data = {
            "id": user.data["id"],
            "email": user.data["email"],
            "first_name": user.data["first_name"],
            "last_name": user.data["last_name"],
        }
        return success_response(data=user_data)
    
class refresh(APIView):
    def get(self, request):
        try:
            refresh_token = request.COOKIES.get("refresh_token")
            if not refresh_token:
                raise Exception("Refresh token not provided")
            refresh = RefreshToken(refresh_token) # Create RefreshToken instance from the token string
            
            # Extract user_id from token payload
            user_id = refresh["user_id"]
            
            # Fetch user from DB
            user = User.objects.get(id=user_id) 

            response = success_response(message="Token refreshed successfully",
                                        data={
                                            "access_token": str(refresh.access_token),
                                            "user" : {
                                                    "email": user.email,
                                                    "first_name": user.first_name,
                                                    "last_name": user.last_name
                                                }
                                            }
                                        )
        except Exception as e:
            response = error_response(
                message="Invalid refresh token",
                errors=str(e),
                status_code=status.HTTP_401_UNAUTHORIZED
            )
        return response
    
class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user
        password = serializer._validated_data.get("password")
        user.set_password(password)
        user.save()

        return success_response(message="Password changed successfully")
    
class LogoutView(APIView):

    def post(self, request):
        response = success_response(message="Logout successful")
        # Invalidate the refresh token server-side
        try:
            refresh_token = request.COOKIES.get("refresh_token")
            if refresh_token:
                token = RefreshToken(refresh_token)
                token.blacklist()  # Blacklist the token to invalidate it
        except Exception as e:
            pass  # Ignore errors during token invalidation
        # Clear the refresh token cookie
        response.delete_cookie("refresh_token")
        return response
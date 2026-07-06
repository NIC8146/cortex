from django.urls import path
from .views import ChangePasswordView, LoginView, RegisterView, getUserView, refresh, LogoutView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('refresh/', refresh.as_view(), name='refreshtoken'),
    path('user/', getUserView.as_view(), name='getuser'),
    path('changeUserPassword/', ChangePasswordView.as_view(), name='change-password'),
]
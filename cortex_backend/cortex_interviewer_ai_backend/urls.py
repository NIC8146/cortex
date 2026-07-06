from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('userauth.urls')),
    path('api/userdetails/', include('userDetails.urls')),
    path('api/interview/', include('interviewer.urls')),
]

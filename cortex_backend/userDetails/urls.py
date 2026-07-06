from .views import getAllSkillsView, getUserDetailsView
from django.urls import path

urlpatterns = [
    path('get/', getUserDetailsView.as_view(), name='get-user-details'),
    path('getAllSkills/', getAllSkillsView.as_view(), name='get-skills'),
]
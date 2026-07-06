from rest_framework.views import APIView
from rest_framework import status
from utils.api_response import success_response, error_response

from .serializers import UserDetailsSerializer, SkillSerializer
from .models import Skill

class getUserDetailsView(APIView):
    def get(self, request):
        user = request.user
        try:
            user_details = user.UserDetails
            serializer = UserDetailsSerializer(user_details)
        except Exception as e:
            return error_response(errors="User details not found.",  message="Complete your profile",)

        return success_response(data=serializer.data, status_code=status.HTTP_200_OK)

class getAllSkillsView(APIView):
    def get(self, request):
        skills = Skill.objects.all()
        skill_serializer = SkillSerializer(skills, many=True)
        skill_names = [skill['skill_name'] for skill in skill_serializer.data]
        return success_response(data={"skills": skill_names}, status_code=status.HTTP_200_OK)
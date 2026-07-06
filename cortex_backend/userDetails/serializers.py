from rest_framework import serializers
from .models import UserDetails, Education, Projects, Skill, educationBranch, educationCourse
from userauth.serializers import UserProfileSerializer

class educationBranchSerializer(serializers.ModelSerializer):
    class Meta:
        model = educationBranch
        fields = ['branch_name']

class educationCourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = educationCourse
        fields = ['course_name']

class EducationSerializer(serializers.ModelSerializer):
    course = serializers.SlugRelatedField(
        read_only=True,
        slug_field='course_name'
    )
    branch = serializers.SlugRelatedField(
        read_only=True,
        slug_field='branch_name'
    )

    class Meta:
        model = Education
        exclude = ['id']

class ProjectsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projects
        fields = ['project_title', 'project_description']

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ['skill_name']

class UserDetailsSerializer(serializers.ModelSerializer):
    user = UserProfileSerializer(read_only=True)
    skills = serializers.SlugRelatedField(many=True, read_only=True, slug_field='skill_name')
    education = EducationSerializer(read_only=True)
    projects = ProjectsSerializer(many=True)
    class Meta:
        model = UserDetails
        fields = ['user', 'about', 'education', 'skills', 'experience', 'projects']


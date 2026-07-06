from rest_framework import serializers
from .models import Interview, InterviewTranscripts, interviewRoles
from userDetails.models import Skill

class InterviewRolesSerializer(serializers.ModelSerializer):
    def to_representation(self, instance):
        return instance.name
    
    class Meta:
        model = interviewRoles
        fields = ['name']


class InterviewSerializer(serializers.ModelSerializer):
    role = serializers.CharField(source='role.name', read_only=True)
    date = serializers.DateField(format="%d %b %Y", read_only=True)
    time = serializers.TimeField(format="%I:%M %p", read_only=True)

    class Meta:
        model = Interview
        fields = ['id', 'role', 'rating', 'feedback', 'date', 'time', 'duration']


class InterviewStatsSerializer(serializers.Serializer):
    total_interviews = serializers.IntegerField()
    duration = serializers.SerializerMethodField()
    average_rating = serializers.IntegerField()

    def get_duration(self, obj):
        return {
            "hours": obj.get("hours"),
            "minutes": obj.get("minutes"),
            "seconds": obj.get("seconds")
        }

class InterviewTranscriptsSerializer(serializers.ModelSerializer):
    timestamp = serializers.TimeField(format="%I:%M %p", read_only=True)
    class Meta:
        model = InterviewTranscripts
        fields = ['message', 'sender', 'timestamp']

class prepareInterviewSerializer(serializers.ModelSerializer):
    skills = serializers.SlugRelatedField(many=True, queryset=Skill.objects.all(), slug_field='skill_name')
    role = serializers.SlugRelatedField(queryset=interviewRoles.objects.all(), slug_field='name')
    difficulty_level = serializers.ChoiceField(choices=[('Easy', 'Easy'), ('Medium', 'Medium'), ('Hard', 'Hard')], default='Medium')

    class Meta:
        model = Interview
        fields = ['role', 'skills', 'difficulty_level']

class interviewReportSerializer(serializers.ModelSerializer):
    skills = serializers.SlugRelatedField(many=True, queryset=Skill.objects.all(), slug_field='skill_name')
    role = serializers.SlugRelatedField(queryset=interviewRoles.objects.all(), slug_field='name')
    time = serializers.TimeField(format="%I:%M %p", read_only=True)
    date = serializers.DateField(format="%d %b %Y", read_only=True)
    
    class Meta:
        model = Interview
        exclude = ['id', 'user', 'completed', 'started']

    def to_representation(self, instance):
        data = super().to_representation(instance)

        exclude = ["domain_knowledge_rating" , "domain_knowledge_feedback", "problem_solving_rating", "problem_solving_feedback", "communication_rating", "communication_feedback", "reasoning_score", "accuracy_rating", "rating", "feedback"]

        if not instance.report_generated:
            for field in exclude:
                data.pop(field, None)

        return data
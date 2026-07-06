from django.shortcuts import render
from rest_framework.views import APIView
from .models import Interview, interviewRoles
from utils.api_response import success_response, error_response
from .serializers import InterviewRolesSerializer, InterviewSerializer, InterviewStatsSerializer, InterviewTranscriptsSerializer, interviewReportSerializer, prepareInterviewSerializer
from rest_framework.permissions import IsAuthenticated

from interviewerAgentEngine.tasks import generate_report

class getRoles(APIView):

    def get(self, request):
        roles = interviewRoles.objects.all()
        serializer = InterviewRolesSerializer(roles, many=True)

        return success_response(data={"roles": serializer.data})

class getInterviewes(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        interviews = Interview.objects.filter(user=user, completed=True).order_by('-date', '-time')[:50]
        serializer = InterviewSerializer(interviews, many=True)

        return success_response(data={"interviews": serializer.data})
    
class getInterviewStats(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user # Get the authenticated user
        interviews = Interview.objects.filter(user=user, completed=True) # Fetch only completed interviews
        total_interviews = interviews.count()
        totalRating = 0
        seconds = 0

        for interview in interviews:
            seconds += interview.duration.total_seconds()
            try:
                totalRating += interview.rating
            except:
                totalRating += 0


        averageRating = totalRating / total_interviews if total_interviews > 0 else 0

        # Convert total seconds to hours, minutes, seconds
        hours = seconds // 3600
        minutes = (seconds % 3600) // 60
        secs = (seconds % 3600) % 60

        data = {
            "total_interviews": total_interviews,
            "hours": int(hours),
            "minutes": int(minutes),
            "seconds": int(secs),
            "average_rating": averageRating
        }
        serializer = InterviewStatsSerializer(data)

        return success_response(data=serializer.data)
    
class getInterviewTranscripts(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, interview_id):
        user = request.user
        try:
            interview = Interview.objects.get(id=interview_id, user=user)
        except Interview.DoesNotExist:
            return success_response(data={"transcripts": []}, message="Interview not found.")

        transcripts = interview.transcripts.all()
        serializer = InterviewTranscriptsSerializer(transcripts, many=True)

        return success_response(data={"transcripts": serializer.data})
    
class prepareInterview(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = prepareInterviewSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)
        interview = serializer.save(user=request.user) # Associate the interview with the authenticated user

        return success_response(data={"session_id":interview.id}, message="Interview prepared successfully.")
    
class interviewReport(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, interview_id):
        try:
            user = request.user
            interview = Interview.objects.get(id=interview_id, user=user)

            data = interviewReportSerializer(interview).data
            
            if interview.report_generated:
                message = "Report already generated."
            else:
                message = "Report generation in progress"
            return success_response(data=data, message=message)
        except Interview.DoesNotExist:
            return error_response(errors="Interview does not exist")
    
            
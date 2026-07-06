from django.urls import path
from .views import getInterviewTranscripts, getRoles, getInterviewes, getInterviewStats, prepareInterview, interviewReport

urlpatterns = [
    path('getroles/', getRoles.as_view(), name='getroles' ),
    path('getinterviews/', getInterviewes.as_view(), name='getinterviews'),
    path('getinterviewstats/', getInterviewStats.as_view(), name='getInterviewStats'),
    path('getinterviewtranscripts/<int:interview_id>/', getInterviewTranscripts.as_view(), name='getInterviewTranscripts'),
    path('prepareInterview/', prepareInterview.as_view(), name='prepareInterview'),
    path('report/<int:interview_id>/', interviewReport.as_view(), name='interviewReport'),
]

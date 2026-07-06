from django.contrib import admin
from .models import interviewRoles, Interview, InterviewTranscripts

# Register your models here.
admin.site.register(interviewRoles)
admin.site.register(Interview)
admin.site.register(InterviewTranscripts)
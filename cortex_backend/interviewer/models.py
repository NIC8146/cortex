from django.db import models
from userauth.models import User
from userDetails.models import Skill

class Interview(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='interview')
    role = models.ForeignKey('interviewRoles', on_delete=models.CASCADE, related_name='interview_role')
    date = models.DateField(auto_now_add=True)
    time = models.TimeField(auto_now_add=True)
    duration = models.DurationField(null=True, blank=True)
    skills = models.ManyToManyField(Skill, blank=True)
    difficulty_level = models.CharField(max_length=50, choices=[('Easy', 'Easy'), ('Medium', 'Medium'), ('Hard', 'Hard')], default='Medium')
    completed = models.BooleanField(default=False)
    started = models.BooleanField(default=False)


    # report
    report_generated = models.BooleanField(default=False)

    domain_knowledge_rating = models.IntegerField(null=True, blank=True)
    domain_knowledge_feedback = models.TextField(null=True, blank=True)
    problem_solving_rating = models.IntegerField(null=True, blank=True)
    problem_solving_feedback = models.TextField(null=True, blank=True)
    communication_rating = models.IntegerField(null=True, blank=True)
    communication_feedback = models.TextField(null=True, blank=True)
    reasoning_score = models.IntegerField(null=True, blank=True)
    accuracy_rating = models.IntegerField(null=True, blank=True)
    rating = models.IntegerField(null=True, blank=True)

    feedback = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Interview of {self.user.email} for {self.role.name} on {self.date.strftime('%Y-%m-%d')} at {self.time.strftime('%H:%M:%S')}"

class InterviewTranscripts(models.Model):

    interview = models.ForeignKey(Interview, on_delete=models.CASCADE, related_name='transcripts')
    message = models.TextField(null=False, blank=False)
    sender = models.CharField(max_length=20, choices=[('AiInterviewer', 'AI Interviewer'), ('User', 'User')])
    timestamp = models.TimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender} - {self.message[:30]}"


class interviewRoles(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name
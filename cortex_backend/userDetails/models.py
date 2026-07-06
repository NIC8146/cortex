from django.db import models
from userauth.models import User

class UserDetails(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='UserDetails')
    about = models.TextField(max_length=1000, blank=True)
    education = models.OneToOneField('Education', on_delete=models.SET_NULL, null=True, blank=True, related_name='education')
    skills = models.ManyToManyField('Skill', blank=True)
    experience = models.TextField(max_length=2000, blank=True)

    def __str__(self):
        return f"{self.user.email} Details"

class Education(models.Model):
    course = models.ForeignKey('educationCourse', on_delete=models.SET_NULL, null=True, blank=True, related_name='course')
    branch = models.ForeignKey('educationBranch', on_delete=models.SET_NULL, null=True, blank=True, related_name='branch')
    start_year = models.PositiveIntegerField(blank=True, null=True)
    end_year = models.PositiveIntegerField(blank=True, null=True)
    def __str__(self):
        return f"{self.course}, {self.branch}, {self.start_year}-{self.end_year}"

class Projects(models.Model):
    project_title = models.CharField(max_length=255)
    project_description = models.TextField(max_length=2000)
    user_details = models.ForeignKey(UserDetails, on_delete=models.CASCADE, related_name='projects')

    def __str__(self):
        return self.project_title

class Skill(models.Model):
    skill_name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.skill_name
    
class educationBranch(models.Model):
    branch_name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.branch_name
    
class educationCourse(models.Model):
    course_name = models.CharField(max_length=50,unique=True)
    
    def __str__(self):
        return self.course_name
        
from django.contrib import admin

from .models import UserDetails, Education, Projects, Skill, educationBranch, educationCourse
admin.site.register(UserDetails)
admin.site.register(Education)
admin.site.register(Projects)
admin.site.register(Skill)
admin.site.register(educationBranch)
admin.site.register(educationCourse)
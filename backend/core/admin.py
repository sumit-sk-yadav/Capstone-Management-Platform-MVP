from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, CapstoneDocument

# Register your models here.

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "email", "role", "is_staff")
    search_fields = ("username", "email")
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Roles', {'fields': ('role',)}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Roles', {'fields': ('role',)}),
    )

@admin.register(CapstoneDocument)
class CapstoneDocumentAdmin(admin.ModelAdmin):
    list_display = ("title", "cohort", "updated_at")
    list_filter = ("cohort",)
    search_fields = ("title", "description")

from .models import Milestone, MilestoneProgress

@admin.register(Milestone)
class MilestoneAdmin(admin.ModelAdmin):
    list_display = ("title", "cohort", "order")
    list_filter = ("cohort",)
    ordering = ("cohort", "order")

@admin.register(MilestoneProgress)
class MilestoneProgressAdmin(admin.ModelAdmin):
    list_display = ("user", "milestone", "status")
    list_filter = ("status", "milestone__cohort")

from .models import Cohort, CohortMembership, Team, Task, Submission

@admin.register(Cohort)
class CohortAdmin(admin.ModelAdmin):
    list_display = ("name", "start_date", "end_date")
    search_fields = ("name",)

@admin.register(CohortMembership)
class CohortMembershipAdmin(admin.ModelAdmin):
    list_display = ("user", "cohort", "joined_at")
    list_filter = ("cohort",)
    search_fields = ("user__username", "cohort__name")

@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ("name", "cohort", "created_at")
    list_filter = ("cohort",)
    search_fields = ("name", "cohort__name")

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title", "cohort", "deadline")
    list_filter = ("cohort",)
    search_fields = ("title", "cohort__name")

@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ("team", "task", "submitted_at")
    list_filter = ("task__cohort", "task")
    search_fields = ("team__name", "task__title")

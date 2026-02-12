from rest_framework import viewsets, mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from django.http import FileResponse
from core.models import Submission, Task, Team, TeamMember
from core.api.serializers.submissions import SubmissionSerializer
from core.permissions import IsTeamMemberOrStaff

class SubmissionViewSet(mixins.CreateModelMixin,
                        mixins.ListModelMixin,
                        mixins.RetrieveModelMixin,
                        viewsets.GenericViewSet):
    permission_classes = [IsAuthenticated, IsTeamMemberOrStaff]
    serializer_class = SubmissionSerializer
    queryset = Submission.objects.all()

    def get_queryset(self):
        user = self.request.user
        if user.is_professor() or user.is_admin():
            return Submission.objects.all()
        # For learners, return submissions where they are part of the team
        return Submission.objects.filter(team__members__user=user)

    def create(self, request, *args, **kwargs):
        # We need to manually inject 'team' and 'uploader'
        # 'task' ID should be in request.data
        
        user = request.user
        if not user.is_learner():
            return Response({"detail": "Only learners can submit files."}, status=status.HTTP_403_FORBIDDEN)
            
        # Find user's team membership. Assuming user is in one team per cohort? 
        # But we need to know which team this submission is for.
        # Ideally, we find the team related to the task's cohort.
        
        task_id = request.data.get('task')
        if not task_id:
             return Response({"detail": "Task ID is required."}, status=status.HTTP_400_BAD_REQUEST)
        
        task = get_object_or_404(Task, id=task_id)
        
        # Check if user is in a team for this task's cohort
        # Filter TeamMember by user and team__cohort = task.cohort
        membership = TeamMember.objects.filter(user=user, team__cohort=task.cohort).first()
        
        if not membership:
            return Response({"detail": "You are not in a team for this task's cohort."}, status=status.HTTP_403_FORBIDDEN)
            
        team = membership.team
        
        # Prepare data
        data = request.data.copy()
        data['team'] = team.id
        # We handle uploader manually in perform_create or pass it here?
        # Serializer expects 'team' and 'task'. 'uploader' is read_only in serializer but we need to save it.
        
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer, team, user)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    def perform_create(self, serializer, team, user):
        # Snapshop members
        members = team.members.all() # This gives TeamMember objects
        member_users = [m.user for m in members]
        
        submission = serializer.save(uploader=user, team=team)
        submission.members_at_submission.set(member_users)

    @action(detail=False, methods=['get'])
    def my_team_submissions(self, request):
        """
        List submissions for the current user's team(s).
        This is slightly redundant with default list capability if we filter get_queryset correctly,
        but explicit action can be useful if the frontend expects it.
        Let's stick to get_queryset filtering for standard list, but if we need 
        specific 'my team' view across all cohorts, get_queryset handles it.
        """
        return self.list(request)

    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        submission = self.get_object()
        # Permission checked by get_object -> check_object_permissions (IsTeamMemberOrStaff)
        
        if not submission.file:
            return Response({"detail": "No file attached to this submission."}, status=status.HTTP_404_NOT_FOUND)
            
        return FileResponse(submission.file.open(), as_attachment=True, filename=submission.original_name)

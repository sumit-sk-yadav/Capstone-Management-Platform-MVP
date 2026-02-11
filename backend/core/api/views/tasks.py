from rest_framework import viewsets, permissions
from core.models import Task
from core.api.serializers.tasks import TaskSerializer

class TaskViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ReadOnly ViewSet for Tasks.
    Learners should see tasks for their cohort.
    For MVP, we just list all tasks or filter by user's cohort.
    """
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = TaskSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.is_learner():
            # Filter by user's cohort memberships
            return Task.objects.filter(cohort__memberships__user=user)
        return Task.objects.all()

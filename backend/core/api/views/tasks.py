from rest_framework import generics, permissions
from core.models import Task, CohortMembership
from core.api.serializers.tasks import TaskSerializer

class TaskListView(generics.ListAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Assuming a user can be in multiple cohorts, though likely just one active one.
        # We fetch tasks for all cohorts the user is a member of.
        cohort_ids = CohortMembership.objects.filter(user=user).values_list('cohort_id', flat=True)
        return Task.objects.filter(cohort_id__in=cohort_ids).order_by('deadline')

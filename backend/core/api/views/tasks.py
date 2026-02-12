from rest_framework import viewsets, permissions
from core.models import Task, CohortMembership
from core.api.serializers.tasks import TaskSerializer

class TaskViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ReadOnly ViewSet for Tasks.
    Learners see tasks for their cohort(s).
    """
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = TaskSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_learner():
            # Filter by user's cohort memberships and annotate is_submitted
            from django.db.models import Exists, OuterRef
            from core.models import Submission

            # Check if there is a submission for this task by the user's team
            has_submission = Submission.objects.filter(
                task=OuterRef('pk'),
                team__members__user=user
            )

            return Task.objects.filter(cohort__memberships__user=user)\
                .annotate(is_submitted=Exists(has_submission))\
                .distinct()\
                .order_by('deadline')
        return Task.objects.all().order_by('deadline')

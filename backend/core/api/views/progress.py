from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from core.models import CohortMembership, Milestone, MilestoneProgress
from core.api.serializers.progress import MilestoneSerializer

class StudentProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        
        # 1. Find user's cohort
        membership = CohortMembership.objects.filter(user=user).first()
        if not membership:
            return Response(
                {"detail": "You are not a member of any cohort."}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # 2. Get milestones for that cohort
        milestones = Milestone.objects.filter(cohort=membership.cohort).order_by('order')
        
        # 3. Calculate stats
        total_milestones = milestones.count()
        
        # To calculate completion, we need to check the progress status for each
        # We can optimize this by querying MilestoneProgress directly
        completed_count = MilestoneProgress.objects.filter(
            user=user, 
            milestone__cohort=membership.cohort,
            status=MilestoneProgress.Status.COMPLETED
        ).count()
        
        percentage = 0
        if total_milestones > 0:
            percentage = int((completed_count / total_milestones) * 100)
            
        # 4. Serialize milestones with user context
        serializer = MilestoneSerializer(milestones, many=True, context={'user': user})
        
        return Response({
            "total": total_milestones,
            "completed": completed_count,
            "percentage": percentage,
            "milestones": serializer.data
        })

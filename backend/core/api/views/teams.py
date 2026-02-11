from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from django.shortcuts import get_object_or_404
from core.models import TeamMember, Team
from core.api.serializers.teams import TeamSerializer

class MyTeamView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        try:
            # Find the team membership for the current user
            # Find the team membership for the current user
            # We use filter().first() to handle cases where a user might be in multiple teams
            # (though typically they should only be in one active team)
            membership = TeamMember.objects.select_related('team').filter(user=request.user).first()
            
            if not membership:
                return Response({"detail": "No team assigned."}, status=status.HTTP_404_NOT_FOUND)
                
            team = membership.team
            serializer = TeamSerializer(team)
            return Response(serializer.data)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from core.models import CapstoneDocument, CohortMembership
from core.api.serializers.documents import CapstoneDocumentSerializer

class CapstoneDocumentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        # Find the cohort(s) the student belongs to
        # Assuming for MVP a student belongs to one primary cohort or we take the latest
        membership = CohortMembership.objects.filter(user=request.user).first()
        
        if not membership:
            return Response(
                {"detail": "You are not enrolled in any cohort."},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get the latest document for this cohort
        document = CapstoneDocument.objects.filter(cohort=membership.cohort).order_by('-updated_at').first()
        
        if not document:
             return Response(None, status=status.HTTP_200_OK) # Return null as per requirements
        
        serializer = CapstoneDocumentSerializer(document)
        return Response(serializer.data)

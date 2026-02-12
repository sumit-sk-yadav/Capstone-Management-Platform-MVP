from rest_framework import serializers
from core.models import Milestone, MilestoneProgress

class MilestoneSerializer(serializers.ModelSerializer):
    status = serializers.SerializerMethodField()

    class Meta:
        model = Milestone
        fields = ('id', 'title', 'description', 'order', 'status')

    def get_status(self, obj):
        # We'll pass the user context to the serializer to find their specific progress
        user = self.context.get('user')
        if not user:
            return MilestoneProgress.Status.NOT_STARTED
        
        try:
            progress = obj.progress.get(user=user)
            return progress.status
        except MilestoneProgress.DoesNotExist:
            return MilestoneProgress.Status.NOT_STARTED

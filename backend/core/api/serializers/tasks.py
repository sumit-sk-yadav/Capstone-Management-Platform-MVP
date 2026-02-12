from rest_framework import serializers
from core.models import Task

class TaskSerializer(serializers.ModelSerializer):
    is_submitted = serializers.BooleanField(read_only=True)

    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'deadline', 'created_at', 'cohort', 'is_submitted']
        read_only_fields = ['id', 'created_at', 'is_submitted']

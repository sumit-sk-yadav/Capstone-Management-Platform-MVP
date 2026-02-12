from rest_framework import serializers
from core.models import Task

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'deadline', 'created_at']
        read_only_fields = fields

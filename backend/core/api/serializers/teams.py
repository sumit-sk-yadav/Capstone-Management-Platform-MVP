from rest_framework import serializers
from django.contrib.auth import get_user_model
from core.models import Team, TeamMember

User = get_user_model()

class TeamMemberUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']

class TeamMemberSerializer(serializers.ModelSerializer):
    user = TeamMemberUserSerializer(read_only=True)

    class Meta:
        model = TeamMember
        fields = ['id', 'user', 'joined_at']

class TeamSerializer(serializers.ModelSerializer):
    members = TeamMemberSerializer(many=True, read_only=True)

    class Meta:
        model = Team
        fields = ['id', 'name', 'members', 'created_at']

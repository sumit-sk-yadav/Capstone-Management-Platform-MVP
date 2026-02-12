from rest_framework import serializers
from core.models import CapstoneDocument

class CapstoneDocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CapstoneDocument
        fields = ('id', 'title', 'description', 'file_url', 'updated_at')

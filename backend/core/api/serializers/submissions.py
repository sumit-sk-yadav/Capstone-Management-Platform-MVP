from rest_framework import serializers
from core.models import Submission, User
import mimetypes

class SubmissionSerializer(serializers.ModelSerializer):
    file_size = serializers.IntegerField(source='size', read_only=True)
    file_type = serializers.CharField(source='mime_type', read_only=True)
    file_name = serializers.CharField(source='original_name', read_only=True)
    uploader_name = serializers.SerializerMethodField()
    submitted_at = serializers.DateTimeField(read_only=True)

    class Meta:
        model = Submission
        fields = [
            'id', 'team', 'task', 'file', 'file_url', 
            'uploader', 'uploader_name', 'members_at_submission',
            'file_name', 'file_type', 'file_size', 'submitted_at'
        ]
        read_only_fields = ['uploader', 'members_at_submission', 'team']

    def get_uploader_name(self, obj):
        return obj.uploader.username if obj.uploader else "Unknown"

    def validate_file(self, value):
        # 10MB limit
        limit_mb = 10
        if value.size > limit_mb * 1024 * 1024:
            raise serializers.ValidationError(f"File too large. Size should not exceed {limit_mb} MB.")
        
        # Allowed types
        allowed_types = [
            'application/pdf', 
            'application/zip', 
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document', # .docx
            'text/plain',
            'text/csv'
        ]
        
        # Guess mime type if not provided by browser/client correctly (though UploadedFile usually has it)
        content_type = getattr(value, 'content_type', '')
        if not content_type:
             content_type, _ = mimetypes.guess_type(value.name)

        if content_type not in allowed_types:
             raise serializers.ValidationError(f"Unsupported file type: {content_type}. Allowed types: PDF, ZIP, DOCX, TXT, CSV.")

        return value

    def create(self, validated_data):
        # Helper to set metadata from the file object
        file_obj = validated_data.get('file')
        if file_obj:
            validated_data['size'] = file_obj.size
            validated_data['original_name'] = file_obj.name
            
            content_type = getattr(file_obj, 'content_type', '')
            if not content_type:
                 content_type, _ = mimetypes.guess_type(file_obj.name)
            validated_data['mime_type'] = content_type or 'application/octet-stream'

        return super().create(validated_data)

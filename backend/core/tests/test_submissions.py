from django.test import TestCase
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from rest_framework.test import APIClient
from rest_framework import status
from core.models import Team, Cohort, Task, Submission, TeamMember
from django.utils import timezone
import datetime

User = get_user_model()

class SubmissionTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        
        # Create users
        self.learner1 = User.objects.create_user(username='learner1', password='password', role='LEARNER')
        self.learner2 = User.objects.create_user(username='learner2', password='password', role='LEARNER') # Same team
        self.learner3 = User.objects.create_user(username='learner3', password='password', role='LEARNER') # Diff team
        self.professor = User.objects.create_user(username='prof', password='password', role='PROFESSOR')
        
        # Create cohort and tasks
        self.cohort = Cohort.objects.create(name='C1', start_date=timezone.now(), end_date=timezone.now())
        self.task = Task.objects.create(title='Task 1', description='Desc', cohort=self.cohort, deadline=timezone.now())
        
        # Create teams
        self.team1 = Team.objects.create(name='Team 1', cohort=self.cohort)
        self.team2 = Team.objects.create(name='Team 2', cohort=self.cohort)
        
        # Memberships
        TeamMember.objects.create(user=self.learner1, team=self.team1)
        TeamMember.objects.create(user=self.learner2, team=self.team1)
        TeamMember.objects.create(user=self.learner3, team=self.team2)

    def test_upload_submission(self):
        self.client.force_authenticate(user=self.learner1)
        file_content = b"test content"
        file = SimpleUploadedFile("test.txt", file_content, content_type="text/plain")
        
        data = {
            'task': self.task.id,
            'file': file
        }
        
        response = self.client.post('/api/submissions/', data, format='multipart')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Submission.objects.count(), 1)
        submission = Submission.objects.first()
        self.assertTrue(submission.file.name.startswith('submissions/'))
        self.assertEqual(submission.uploader, self.learner1)
        self.assertEqual(submission.team, self.team1)
        self.assertEqual(submission.members_at_submission.count(), 2) # learner1 and learner2

    def test_list_team_submissions(self):
        # Create a submission for team 1
        sub1 = Submission.objects.create(team=self.team1, task=self.task, uploader=self.learner1)
        sub1.members_at_submission.add(self.learner1, self.learner2)
        
        # Authenticate as learner2 (teammate)
        self.client.force_authenticate(user=self.learner2)
        response = self.client.get('/api/submissions/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['id'], sub1.id)
        
        # Authenticate as learner3 (other team)
        self.client.force_authenticate(user=self.learner3)
        response = self.client.get('/api/submissions/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_download_permissions(self):
        sub1 = Submission.objects.create(team=self.team1, task=self.task, uploader=self.learner1, original_name="test.txt")
        file_content = b"test content"
        sub1.file.save("test.txt", SimpleUploadedFile("test.txt", file_content))
        
        # Learner 2 (teammate)
        self.client.force_authenticate(user=self.learner2)
        response = self.client.get(f'/api/submissions/{sub1.id}/download/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Learner 3 (outsider)
        self.client.force_authenticate(user=self.learner3)
        response = self.client.get(f'/api/submissions/{sub1.id}/download/')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND) # Detail: Not found (filtered queryset)
        
        # Professor
        self.client.force_authenticate(user=self.professor)
        response = self.client.get(f'/api/submissions/{sub1.id}/download/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from core.models import User, Cohort, CohortMembership, Team, TeamMember, Task, Submission
from django.utils import timezone
from datetime import timedelta

class TaskViewSetTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        
        # Create Users
        self.learner = User.objects.create_user(username='learner', password='password', role=User.Role.LEARNER)
        self.other_learner = User.objects.create_user(username='other', password='password', role=User.Role.LEARNER)
        
        # Create Cohort
        self.cohort = Cohort.objects.create(
            name='Cohort 1',
            start_date=timezone.now().date(),
            end_date=timezone.now().date() + timedelta(days=30)
        )
        
        # Memberships
        CohortMembership.objects.create(user=self.learner, cohort=self.cohort)
        
        # Team
        self.team = Team.objects.create(name='Team A', cohort=self.cohort)
        TeamMember.objects.create(user=self.learner, team=self.team)
        
        # Tasks
        self.task1 = Task.objects.create(
            title='Task 1',
            description='Desc 1',
            cohort=self.cohort,
            deadline=timezone.now() + timedelta(days=5)
        )
        self.task2 = Task.objects.create(
            title='Task 2',
            description='Desc 2',
            cohort=self.cohort,
            deadline=timezone.now() + timedelta(days=10)
        )
        
        # Authenticate
        self.client.force_authenticate(user=self.learner)

    def test_list_tasks(self):
        url = reverse('task-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)
        
    def test_is_submitted_annotation(self):
        # Submit Task 1
        Submission.objects.create(
            team=self.team,
            task=self.task1,
            uploader=self.learner
        )
        
        url = reverse('task-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Sort by deadline to match order
        tasks = sorted(response.data, key=lambda x: x['deadline'])
        
        # Task 1 should be submitted
        self.assertTrue(tasks[0]['is_submitted'])
        self.assertEqual(tasks[0]['id'], self.task1.id)
        
        # Task 2 should NOT be submitted
        self.assertFalse(tasks[1]['is_submitted'])
        self.assertEqual(tasks[1]['id'], self.task2.id)

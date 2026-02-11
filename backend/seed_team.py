import os
import django
from django.conf import settings

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from core.models import Cohort, Team, TeamMember, Task
from datetime import date, timedelta
from django.utils import timezone

User = get_user_model()

def seed(username='learner1', password='password123'):
    # Create Learner
    user, created = User.objects.get_or_create(username=username, defaults={
        'email': f'{username}@example.com',
        'first_name': 'Test',
        'last_name': 'Learner',
        'role': User.Role.LEARNER
    })
    if created:
        user.set_password(password)
        user.save()
        print(f"Created user: {username}")
    else:
        print(f"User {username} already exists")

    # Create Cohort
    cohort, created = Cohort.objects.get_or_create(name='Test Cohort 2026', defaults={
        'start_date': date.today(),
        'end_date': date.today()
    })
    
    # Create Team
    team, created = Team.objects.get_or_create(name='The Avengers', cohort=cohort)
    
    # Assign User to Team
    TeamMember.objects.get_or_create(user=user, team=team)
    print(f"Assigned {username} to team {team.name}")

    # Create a teammate
    teammate, created = User.objects.get_or_create(username='learner2', defaults={
        'email': 'learner2@example.com',
        'first_name': 'Tony',
        'last_name': 'Stark',
        'role': User.Role.LEARNER
    })
    if created:
        teammate.set_password('password123')
        teammate.save()
    TeamMember.objects.get_or_create(user=teammate, team=team)
    print(f"Assigned {teammate.username} to team {team.name}")

    # Create Task
    task, created = Task.objects.get_or_create(title='Seed Task', cohort=cohort, defaults={
        'description': 'A task for testing file uploads',
        'deadline': timezone.now() + timedelta(days=7)
    })
    print(f"Created task: {task.title} (ID: {task.id})")

if __name__ == '__main__':
    seed()

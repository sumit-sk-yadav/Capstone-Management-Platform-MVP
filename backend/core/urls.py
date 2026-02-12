from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView
from core.api.views.auth import (
    LearnerRegistrationView,
    ProfessorRegistrationView,
    AdminRegistrationView,
    CookieTokenObtainPairView
)
from core.api.views.users import UserDetailView
from core.api.views.tasks import TaskViewSet
from core.api.views.documents import CapstoneDocumentView
from core.api.views.progress import StudentProgressView
from core.api.views.teams import MyTeamView
from core.api.views.submissions import SubmissionViewSet
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'submissions', SubmissionViewSet, basename='submission')
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    path('auth/register/learner/', LearnerRegistrationView.as_view(), name='register_learner'),
    path('auth/register/professor/', ProfessorRegistrationView.as_view(), name='register_professor'),
    path('auth/register/admin/', AdminRegistrationView.as_view(), name='register_admin'),
    path('auth/login/', CookieTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/me/', UserDetailView.as_view(), name='user_detail'),
    path('students/capstone-document/', CapstoneDocumentView.as_view(), name='capstone-document'),
    path('students/progress/', StudentProgressView.as_view(), name='student-progress'),
    path('teams/my-team/', MyTeamView.as_view(), name='my_team'),
    path('', include(router.urls)),
]

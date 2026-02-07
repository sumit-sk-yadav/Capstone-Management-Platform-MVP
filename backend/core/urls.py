from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    LearnerRegistrationView,
    ProfessorRegistrationView,
    AdminRegistrationView,
    CustomTokenObtainPairView
)

urlpatterns = [
    path('auth/register/learner/', LearnerRegistrationView.as_view(), name='register_learner'),
    path('auth/register/professor/', ProfessorRegistrationView.as_view(), name='register_professor'),
    path('auth/register/admin/', AdminRegistrationView.as_view(), name='register_admin'),
    path('auth/login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

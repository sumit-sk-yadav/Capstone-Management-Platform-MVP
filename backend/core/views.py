from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import (
    LearnerRegistrationSerializer,
    ProfessorRegistrationSerializer,
    AdminRegistrationSerializer,
    CustomTokenObtainPairSerializer
)
from django.contrib.auth import get_user_model

User = get_user_model()

class LearnerRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = LearnerRegistrationSerializer

class ProfessorRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = ProfessorRegistrationSerializer

class AdminRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = AdminRegistrationSerializer

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

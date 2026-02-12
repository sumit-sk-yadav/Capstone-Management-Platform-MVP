from rest_framework.permissions import BasePermission

class IsLearner(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'LEARNER'

class IsProfessor(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'PROFESSOR'

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'ADMIN'

class IsTeamMemberOrStaff(BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.user.is_authenticated and (request.user.is_professor() or request.user.is_admin()):
            return True
        if hasattr(obj, 'team'):
             return obj.team.members.filter(user=request.user).exists()
        return False

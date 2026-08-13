from rest_framework import serializers
from ..models import User


class RegisterSerializer(serializers.Serializer):
    class Meta:
        model = User
        fields = ["name", "email", "role", "created_at"]

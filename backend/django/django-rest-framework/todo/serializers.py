from rest_framework import serializers
from .models import User


# Define a serializer for the User model to convert complex data types to JSON and validate input data
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        # Specify the model that this serializer is based on
        model = User

        # Include all fields from the User model in the serialized output
        fields = "__all__"  # Can be replaced with ['name', 'email', 'age'] for specific fields

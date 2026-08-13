from rest_framework.decorators import (
    api_view,
)  # Used to define function-based API views
from rest_framework.response import Response  # Returns API responses in JSON format
from rest_framework import status  # Provides standard HTTP status codes
from .models import User  # Import the User model to interact with database records
from .serializers import (
    UserSerializer,
)  # Serializer to handle data conversion and validation


# Define an API view to get all users
@api_view(["GET"])  # Restrict this view to the GET HTTP method
def get_all_user(request):
    # Retrieve all User objects from the database
    users = User.objects.all()

    # Serialize the queryset into JSON format
    serializer = UserSerializer(users, many=True)  # many=True for multiple objects
    return Response(serializer.data)  # Return serialized data as a response


# Define an API view to create a new user
@api_view(["POST"])  # Restrict this view to the POST HTTP method
def create_user(request):
    # Deserialize and validate incoming data using the serializer
    serializer = UserSerializer(data=request.data)

    # Print the serializer instance for debugging
    print(serializer)

    # Check if the incoming data is valid according to model rules
    if serializer.is_valid():
        serializer.save()  # Save the data to the database
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    # Return validation errors if the data is invalid
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Define an API view to handle operations on a single user object
@api_view(["GET", "PUT", "DELETE"])  # Allow GET, PUT, DELETE methods for this view
def user_details(request, pk):
    # Try to retrieve a user by primary key (pk); handle case where user doesn't exist
    try:
        user = User.objects.get(pk=pk)
    except User.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    # Handle the GET request to retrieve user details
    if request.method == "GET":
        serializer = UserSerializer(user)
        return Response(serializer.data)

    # Handle the PUT request to update user details
    if request.method == "PUT":
        # Deserialize and validate incoming data for the specific user
        serializer = UserSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()  # Save updated data to the database
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # Handle the DELETE request to remove the user from the database
    if request.method == "DELETE":
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

from rest_framework.decorators import APIView
from rest_framework.response import Response
from ..serializers import RegisterSerializer
from rest_framework import status
from ..utils import AppError


# Create your views here.
class RegisterView(APIView):
    def post(self, request):
        data = request.data

        serialiser = RegisterSerializer(data)
        print("helloooooooooooooooooooooo")

        raise AppError("helloooooooooooooooooooooo", status=401)

        return Response({"message": "User created"}, status=status.HTTP_201_CREATED)

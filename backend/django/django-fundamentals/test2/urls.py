from django.urls import path  # Importing the `path` function to define URL patterns
from . import (
    views,
)  # Importing the `views` module from the current directory (.) to link views to URLs

# Define URL patterns for the app
urlpatterns = [
    # Home route
    # This route matches the base URL of the app (e.g., "http://localhost:8000/").
    # It calls the `home` function in `views.py` and assigns the name "Home" to this route.
    path("", views.home, name="Home"),
]

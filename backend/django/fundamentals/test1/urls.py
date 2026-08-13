from django.urls import path  # Importing the `path` function to define URL patterns
from . import (
    views,
)  # Importing the `views` module from the current directory (.) to link views to URLs

# Defining the URL patterns for the app
urlpatterns = [
    # Home page route
    # The empty string "" matches the base URL (e.g., "http://localhost:8000/test1/").
    # It calls the `home` function in `views.py` and names this route "test1_home".
    path("", views.home, name="test1_home"),
    # About page route
    # The "about/" string matches "http://localhost:8000/test1/about/".
    # It calls the `about` function in `views.py` and names this route "test1_about".
    # The `path()` function is used to map a URL pattern to a view function.
    path("about/", views.about, name="test1_about"),
    # "about/": This is the URL pattern.
    # When a user visits 'http://yourdomain/about/', Django will trigger the associated view function 'views.about'.
    # views.about:
    # This is the view function in your `views.py` file that handles requests to the "/about/" page.
    # It renders the appropriate template and sends back an HTTP response to the user's browser.
    # name="test1_about":
    # The name argument provides a way to uniquely identify this URL pattern.
    # You can refer to this URL by its name in Django templates using the `{% url %}` template tag.
    # For example: `{% url 'test1_about' %}` will generate the URL '/about/' dynamically.
]

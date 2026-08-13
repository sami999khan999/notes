"""
URL configuration for testProject project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/

Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')

Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')

Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin  # Importing Django's admin module
from django.urls import (
    path,
    include,
)  # Importing path and include functions for URL routing

# Define the URL patterns for the project
urlpatterns = [
    # Admin route
    # This route is for the Django admin interface, accessible at '/admin/'.
    path("admin/", admin.site.urls),
    # Include URL patterns from the 'test1' app
    # Routes starting with 'test1/' will be handled by 'test1.urls'.
    path("test1/", include("test1.urls")),
    # Include URL patterns from the 'test2' app
    # Routes starting with 'test2/' will be handled by 'test2.urls'.
    path("test2/", include("test2.urls")),
]

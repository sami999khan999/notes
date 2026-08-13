from django.urls import path
from . import views

urlpatterns = [
    path("users/", views.get_all_user, name="get_all_user"),
    path("user/create", views.create_user, name="create_user"),
    path("user/<int:pk>", views.user_details, name="user_details"),
]

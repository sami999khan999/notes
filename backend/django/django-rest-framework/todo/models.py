from django.db import models


# Define the User model, representing users in the database
class User(models.Model):
    # User's name with a character limit of 100
    name = models.CharField(max_length=100)
    # User's email address (automatically validated by Django)
    email = models.EmailField(max_length=100)
    # User's age, stored as an integer value
    age = models.IntegerField()

    # String representation of the User object, used in admin panel and shell
    def __str__(self):
        return self.name

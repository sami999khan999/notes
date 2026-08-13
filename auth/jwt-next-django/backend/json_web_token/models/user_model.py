from django.db import models
import uuid


class User(models.Model):
    USER_ROLES = ("USER", "USER"), ("ADMIN", "ADMIN")

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255, null=False)
    email = models.CharField(max_length=255, unique=True, null=False, blank=False)
    role = models.CharField(choices=USER_ROLES, default="USER")
    password_hash = models.TextField(null=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Refresh_Token(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    token_hash = models.TextField(null=False)
    user_agent = models.TextField()
    ip_address = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user_id", "user_agent", "ip_address"],
                name="unique_user_device_ip",
            ),
        ]

    def __str__(self):
        return self.user_id

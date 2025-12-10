from django.db import models
from django.contrib.auth.models import User 

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    counselor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='counselees')
    age = models.IntegerField(null=True, blank=True)
    bio = models.TextField(blank=True)
    phone = models.CharField(max_length=15, blank=True)
    emergency_contact = models.CharField(max_length=100, blank=True)
    friends = models.ManyToManyField("self", symmetrical=False, blank=True, related_name='friend_of')
    is_counselor = models.BooleanField(default=False)

    def __str__(self):
        return self.user.username
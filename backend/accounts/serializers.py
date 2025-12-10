from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Profile

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    friends = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = ['user', 'age', 'bio', 'phone', 'emergency_contact', 'friends']

    def get_friends(self, obj):
        # Return a list of usernames instead of IDs
        return [friend.user.username for friend in obj.friends.all()]
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Profile
from .serializers import ProfileSerializer, UserSerializer
from django.contrib.auth.models import User
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email')
    is_counselor = request.data.get('is_counselor', False)

    if not username or not password:
        return Response({'error': 'Username and password required'}, status=400)

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=400)

    user = User.objects.create_user(username=username, password=password, email=email)

    Profile.objects.create(
        user=user,
        is_counselor=is_counselor
    )

    return Response({'message': 'User registered successfully!'}, status=201)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user is None:
        return Response({"error": "Invalid username or password"}, status=400)

    token, _ = Token.objects.get_or_create(user=user)
    profile = Profile.objects.get(user=user)

    return Response({
        "username": user.username,
        "is_counselor": profile.is_counselor,
        "token": token.key
    }, status=200)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_profile(request):
    profile = Profile.objects.get(user=request.user)
    serializer = ProfileSerializer(profile)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_friend(request):
    username = request.data.get('username')
    if not username:
        return Response({'error': 'Username is required.'}, status=400)

    try:
        friend_user = User.objects.get(username=username)
    except User.DoesNotExist:
        return Response({'error': 'User not found.'}, status=404)

        # Guarantee both users have Profile objects
    profile, _ = Profile.objects.get_or_create(user=request.user)
    friend_profile, _ = Profile.objects.get_or_create(user=friend_user)

    # Avoid adding self
    if friend_user == request.user:
        return Response({'error': 'You cannot add yourself.'}, status=400)

    # You can store friends as a ManyToManyField or a simple list
    # For now let's assume Profile has a friends field: friends = models.ManyToManyField('self', blank=True)
    profile.friends.add(friend_user.profile)           # Add friend to current user
    friend_user.profile.friends.add(profile)           # Add current user to friend
    profile.save()
    friend_user.profile.save()

    return Response({'message': f'{username} added as a friend!'}, status=200)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def remove_friend(request):
    username = request.data.get('username')
    if not username:
        return Response({'error': 'Username is required.'}, status=400)

    try:
        friend_user = User.objects.get(username=username)
    except User.DoesNotExist:
        return Response({'error': 'User not found.'}, status=404)

    profile, _ = Profile.objects.get_or_create(user=request.user)
    friend_profile, _ = Profile.objects.get_or_create(user=friend_user)

    if friend_user.profile not in profile.friends.all():
        return Response({'error': f'{username} is not your friend.'}, status=400)

    profile.friends.remove(friend_user.profile)
    friend_user.profile.friends.remove(profile)
    profile.save()
    friend_user.profile.save()
    
    return Response({'message': f'{username} has been removed from your friends list.'})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def counselor_dashboard(request):
    profile = Profile.objects.get(user=request.user)

    if not profile.is_counselor:
        return Response({'error': 'Not authorized'}, status=403)

    clients = Profile.objects.filter(counselor=request.user)

    return Response({
        "counselor": request.user.username,
        "num_clients": clients.count(),
        "clients": [c.user.username for c in clients]
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def connect_to_counselor(request):
    user_profile = Profile.objects.get(user=request.user)

    # If youth already assigned a counselor, return them
    if user_profile.counselor:
        return Response({
            "counselor": user_profile.counselor.username
        }, status=200)

    # Find *any* counselor
    counselor_profile = Profile.objects.filter(is_counselor=True).first()

    if not counselor_profile:
        return Response({"error": "No counselors available"}, status=404)

    # Assign counselor
    user_profile.counselor = counselor_profile.user
    user_profile.save()

    return Response({
        "counselor": counselor_profile.user.username,
        "message": f"You have been connected to counselor {counselor_profile.user.username}"
    })
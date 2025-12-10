from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_user, name='register'),
    path('profile/', views.get_profile, name='profile'),
    path('add_friend/', views.add_friend, name='add_friend'),
    path('remove_friend/', views.remove_friend, name='remove_friend'),
    path("counselor/dashboard/", views.counselor_dashboard),
    path("login_user/", views.login_user),
    path("connect_counselor/", views.connect_to_counselor),
]

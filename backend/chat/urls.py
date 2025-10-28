from django.urls import path
from . import views

urlpatterns = [
    path('chat/', views.chat, name='chat-api'),
    path('register/', views.register_user, name='register'),
    path('login/', views.login_user, name='login'),
]

from django.urls import path
from . import views

urlpatterns = [
    path('', views.welcome, name='welcome'),
    path('register/', views.register, name='register'),
    path('forms/', views.forms, name='forms'),
    path('book/', views.book, name='book'),
    path('thankyou/', views.thankyou, name='thankyou'),
]
from django.urls import path
from . import views

urlpatterns = [
    path('analyze/', views.analyze_bias, name='analyze_bias'),
]

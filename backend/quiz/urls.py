id="m1p2es"
from django.urls import path
from . import views

urlpatterns = [
    path('quizzes/', views.quiz_list, name='quiz-list'),

    path(
        'quizzes/<str:quiz_id>/start/',
        views.start_quiz,
        name='quiz-start'
    ),

    path(
        'quiz-sessions/<str:session_id>/answer/',
        views.submit_answer,
        name='submit-answer'
    ),

    path(
        'quiz-sessions/<str:session_id>/hint/',
        views.get_hint,
        name='get-hint'
    ),

    path(
        'quiz-sessions/<str:session_id>/complete/',
        views.complete_quiz,
        name='complete-session'
    ),
]

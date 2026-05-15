from django.urls import path
from . import views

urlpatterns = [
    # 퀴즈 목록 / 상세
    path('quizzes/', views.quiz_list, name='quiz-list'),
    path('quizzes/<str:quiz_id>/', views.quiz_detail, name='quiz-detail'),

    # 세션 시작
    path('quizzes/<str:quiz_id>/start/', views.quiz_start, name='quiz-start'),

    # 세션 진행
    path('quiz-sessions/<str:session_id>/questions/<int:index>/', views.get_question, name='get-question'),
    path('quiz-sessions/<str:session_id>/answer/', views.submit_answer, name='submit-answer'),
    path('quiz-sessions/<str:session_id>/hint/', views.get_hint, name='get-hint'),
    path('quiz-sessions/<str:session_id>/complete/', views.complete_session, name='complete-session'),
]

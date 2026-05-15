from django.db import models

# Create your models here.
from django.db import models
import uuid

class Quiz(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    xp_reward = models.IntegerField(default=90)
    pro_only = models.BooleanField(default=False)

    def __str__(self):
        return self.title


class Question(models.Model):
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='questions')
    index = models.IntegerField()
    text = models.TextField()
    choices = models.JSONField()        # ["선택지1", "선택지2", "선택지3", "선택지4"]
    answer_index = models.IntegerField()
    xp_reward = models.IntegerField(default=30)
    explanation = models.TextField(null=True, blank=True)  # GPT 해설 캐싱

    def __str__(self):
        return f"{self.quiz.title} - Q{self.index}"


class QuizSession(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE)
    current_index = models.IntegerField(default=0)
    score = models.IntegerField(default=0)
    finished = models.BooleanField(default=False)
    hint_used = models.JSONField(default=list)   # 힌트 사용한 question id 목록
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Session {self.id} - {self.quiz.title}"

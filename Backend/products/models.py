
from django.db import models

class Users(models.Model):

    name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=10)

    password = models.CharField(max_length=128)

    course = models.CharField(max_length=100)

    def __str__(self):
        return self.email
class Courses(models.Model):

    name = models.CharField(max_length=100)
    fees = models.PositiveIntegerField()
    image = models.URLField(blank=True)

    def __str__(self):
        return self.name
class Enrollment(models.Model):

    student = models.ForeignKey(
        Users,
        on_delete=models.CASCADE
    )

    course = models.ForeignKey(
        Courses,
        on_delete=models.CASCADE
    )

    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'course')

    def __str__(self):
        return self.student.name + " - " + self.course.name


# Create your models here.

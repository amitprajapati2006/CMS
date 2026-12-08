from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.Api, name='register'),
    path('login/', views.Login, name='login'),
    path('admin-login/', views.admin_login, name='admin_login'),

    path('students/', views.student_list, name='student_list'),

    # Courses
    path('courses/', views.course_list, name='course_list'),
    path('add-course/', views.add_course, name='add_course'),
    path('update-course/<int:id>/', views.update_course, name='update_course'),
    path('delete-course/<int:id>/', views.delete_course, name='delete_course'),

    # Enrollment
    path('enroll-course/', views.enroll_course, name='enroll_course'),
    path('my-enrollments/', views.my_enrollments, name='my_enrollments'),
    path('all-enrollments/', views.all_enrollments, name='all_enrollments'),

    # Student Profile
    path('student-profile/', views.student_profile, name='student_profile'),
    path('update-student/', views.update_student, name='update_student'),
    path('delete-student/', views.delete_student, name='delete_student'),
]
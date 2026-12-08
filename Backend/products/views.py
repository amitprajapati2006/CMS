
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.contrib.auth.hashers import make_password, check_password
import json

from .models import Users, Courses, Enrollment



@csrf_exempt
def Api(req):

    if req.method == 'POST':
        try:
            data = json.loads(req.body)

            name = (data.get('name') or '').strip()
            email = (data.get('email') or '').strip().lower()
            phone = (data.get('phone') or '').strip()
            password = data.get('password') or ''

            # Course is now optional
            course = (data.get('course') or '').strip()

            # Required fields
            if not all([name, email, phone, password]):
                return JsonResponse({
                    'message': 'Name, email, phone and password are required'
                }, status=400)

            if Users.objects.filter(email__iexact=email).exists():
                return JsonResponse({
                    'message': 'Email already registered'
                }, status=400)

            user = Users.objects.create(
                name=name,
                email=email,
                phone=phone,
                password=make_password(password),
                course=course
            )

            return JsonResponse({
                'message': 'Registration successful',
                'user_id': user.id
            }, status=201)

        except Exception as e:
            print("Registration Error:", str(e))

            return JsonResponse({
                'message': 'Registration failed'
            }, status=400)

    return JsonResponse({
        'message': 'API is running'
    }, status=200)



@csrf_exempt
def Login(req):

    if req.method == 'POST':
        try:
            data = json.loads(req.body)

            email = data.get('email')
            password = data.get('password')

            print("Received Email:", email)
            print("Password received:", bool(password))

            if not email or not password:
                return JsonResponse({
                    'message': 'Email and password are required'
                }, status=400)

            user = Users.objects.filter(email=email).first()

            if user is None:
                return JsonResponse({
                    'message': 'Invalid email or password'
                }, status=401)

            if check_password(password, user.password):

                return JsonResponse({
                    'message': 'Login successful',
                    'user_id': user.id,
                    'name': user.name,
                    'email': user.email
                }, status=200)

            return JsonResponse({
                'message': 'Invalid email or password'
            }, status=401)

        except Exception as e:
            print("Login Error:", str(e))

            return JsonResponse({
                'message': 'Login failed'
            }, status=400)

    return JsonResponse({
        'message': 'Login API is running'
    }, status=200)


@csrf_exempt
def admin_login(request):

    if request.method == "POST":
        try:
            data = json.loads(request.body)

            email = data.get("email")
            password = data.get("password")

            if not email or not password:
                return JsonResponse({
                    "message": "Email and password are required"
                }, status=400)

            from django.contrib.auth.models import User

            user = User.objects.filter(email__iexact=email).first()

            if user and user.check_password(password) and user.is_active and user.is_staff:

                return JsonResponse({
                    "message": "Admin Login Successful",
                    "role": "admin",
                    "user_id": user.id,
                    "email": user.email
                }, status=200)

            return JsonResponse({
                "message": "Invalid Admin Email or Password"
            }, status=401)

        except Exception as e:
            print("Admin Login Error:", str(e))

            return JsonResponse({
                "message": "Admin Login Failed"
            }, status=400)

    return JsonResponse({
        "message": "POST method required"
    }, status=405)


# Show All Courses

@csrf_exempt
def course_list(request):

    if request.method == "GET":

        courses = Courses.objects.all().order_by('-id')

        data = []

        for c in courses:
            data.append({
                "id": c.id,
                "name": c.name,
                "fees": c.fees,
                "image": c.image
            })

        return JsonResponse(data, safe=False)


# Add New Course

@csrf_exempt
def add_course(request):

    if request.method == "POST":

        try:
            data = json.loads(request.body)

            name = data.get("name")
            fees = data.get("fees")
            image = data.get("image", "")

            if not name or fees is None or int(fees) <= 0:
                return JsonResponse({
                    "message": "Enter valid course details"
                }, status=400)

            course = Courses.objects.create(
                name=name,
                fees=int(fees),
                image=image
            )

            return JsonResponse({
                "message": "Course added successfully",
                "id": course.id
            }, status=201)

        except Exception as e:
            print("Add Course Error:", str(e))

            return JsonResponse({
                "message": "Course add failed"
            }, status=400)


# Update Course

@csrf_exempt
def update_course(request, id):

    if request.method == "PUT":

        try:
            course = Courses.objects.get(id=id)
            data = json.loads(request.body)

            course.name = data.get("name", course.name)
            course.fees = int(data.get("fees", course.fees))
            course.image = data.get("image", course.image)

            course.save()

            return JsonResponse({
                "message": "Course updated successfully"
            })

        except Courses.DoesNotExist:
            return JsonResponse({
                "message": "Course not found"
            }, status=404)

        except Exception as e:
            print("Update Error:", str(e))

            return JsonResponse({
                "message": "Update failed"
            }, status=400)


# Delete Course

@csrf_exempt
def delete_course(request, id):

    if request.method == "DELETE":

        try:
            course = Courses.objects.get(id=id)
            course.delete()

            return JsonResponse({
                "message": "Course deleted successfully"
            })

        except Courses.DoesNotExist:
            return JsonResponse({
                "message": "Course not found"
            }, status=404)


# Enroll Student in Course

@csrf_exempt
def enroll_course(request):

    if request.method == "POST":

        try:
            data = json.loads(request.body)

            student_id = data.get("student_id")
            course_id = data.get("course_id")

            if not student_id or not course_id:
                return JsonResponse({
                    "message": "Student ID and Course ID required"
                }, status=400)

            student = Users.objects.get(id=student_id)
            course = Courses.objects.get(id=course_id)

            enrollment, created = Enrollment.objects.get_or_create(
                student=student,
                course=course
            )

            if not created:
                return JsonResponse({
                    "message": "You are already enrolled in this course"
                }, status=409)

            return JsonResponse({
                "message": "Course enrolled successfully",
                "enrollment_id": enrollment.id,
                "student_id": student.id,
                "course_id": course.id
            }, status=201)

        except Users.DoesNotExist:
            return JsonResponse({
                "message": "Student not found"
            }, status=404)

        except Courses.DoesNotExist:
            return JsonResponse({
                "message": "Course not found"
            }, status=404)

        except Exception as e:
            print("Enrollment Error:", str(e))

            return JsonResponse({
                "message": "Enrollment failed"
            }, status=400)

    return JsonResponse({
        "message": "POST method required"
    }, status=405)


# Show Student Enrolled Courses
# Show Student Enrolled Courses

@csrf_exempt
def my_enrollments(request):

    if request.method == "GET":
        try:
            student_id = request.GET.get("student_id")

            if not student_id:
                return JsonResponse({
                    "message": "Student ID required"
                }, status=400)

            enrollments = Enrollment.objects.filter(
                student_id=student_id
            ).select_related("course")

            data = []

            for enrollment in enrollments:
                data.append({
                    "enrollment_id": enrollment.id,
                    "course_id": enrollment.course.id,
                    "name": enrollment.course.name,
                    "fees": enrollment.course.fees,
                    "image": enrollment.course.image,
                    "enrolled_at": enrollment.enrolled_at
                })

            return JsonResponse(data, safe=False)

        except Exception as e:
            print("My Enrollment Error:", str(e))

            return JsonResponse({
                "message": "Unable to fetch enrolled courses"
            }, status=400)

    return JsonResponse({
        "message": "GET method required"
    }, status=405)


# Show All Student Enrollments (Admin)

@csrf_exempt
def all_enrollments(request):

    if request.method == "GET":
        try:
            enrollments = Enrollment.objects.select_related(
                "student", "course"
            ).order_by("-id")

            data = []

            for enrollment in enrollments:
                data.append({
                    "enrollment_id": enrollment.id,

                    "student_id": enrollment.student.id,
                    "student_name": enrollment.student.name,
                    "student_email": enrollment.student.email,
                    "student_phone": enrollment.student.phone,

                    "course_id": enrollment.course.id,
                    "course_name": enrollment.course.name,
                    "course_fees": enrollment.course.fees,

                    "enrolled_at": enrollment.enrolled_at.isoformat()
                })

            return JsonResponse(data, safe=False)

        except Exception as e:
            print("All Enrollments Error:", str(e))

            return JsonResponse({
                "message": "Unable to fetch enrollments"
            }, status=500)

    return JsonResponse({
        "message": "GET method required"
    }, status=405)

# Show Student Profile

@csrf_exempt
def student_profile(request):

    if request.method == "GET":
        try:
            student_id = request.GET.get("student_id")

            if not student_id:
                return JsonResponse({
                    "message": "Student ID required"
                }, status=400)

            student = Users.objects.get(id=student_id)

            return JsonResponse({
                "id": student.id,
                "name": student.name,
                "email": student.email,
                "phone": student.phone,
                "course": student.course
            })

        except Users.DoesNotExist:
            return JsonResponse({
                "message": "Student not found"
            }, status=404)


# Update Student Profile

@csrf_exempt
def update_student(request):

    if request.method == "PUT":
        try:
            data = json.loads(request.body)

            student = Users.objects.get(
                id=data.get("student_id")
            )

            current_password = data.get("current_password")

            if not current_password or not check_password(
                current_password, student.password
            ):
                return JsonResponse({
                    "message": "Current password is incorrect"
                }, status=401)

            name = data.get("name", "").strip()
            email = data.get("email", "").strip()
            phone = data.get("phone", "").strip()

            if not name or not email or not phone:
                return JsonResponse({
                    "message": "All fields are required"
                }, status=400)

            if len(phone) != 10 or not phone.isdigit():
                return JsonResponse({
                    "message": "Enter valid 10 digit phone number"
                }, status=400)

            if Users.objects.filter(email=email).exclude(
                id=student.id
            ).exists():
                return JsonResponse({
                    "message": "Email already exists"
                }, status=400)

            student.name = name
            student.email = email
            student.phone = phone
            student.save()

            return JsonResponse({
                "message": "Profile updated successfully",
                "name": student.name,
                "email": student.email,
                "phone": student.phone
            })

        except Users.DoesNotExist:
            return JsonResponse({
                "message": "Student not found"
            }, status=404)

        except Exception as e:
            print("Update Student Error:", str(e))
            return JsonResponse({
                "message": "Profile update failed"
            }, status=400)


# Delete Student Account

@csrf_exempt
def delete_student(request):

    if request.method == "DELETE":
        try:
            data = json.loads(request.body)

            student = Users.objects.get(
                id=data.get("student_id")
            )

            student.delete()

            return JsonResponse({
                "message": "Account deleted successfully"
            })

        except Users.DoesNotExist:
            return JsonResponse({
                "message": "Student not found"
            }, status=404)

        except Exception as e:
            print("Delete Student Error:", str(e))
            return JsonResponse({
                "message": "Account deletion failed"
            }, status=400)

    return JsonResponse({
        "message": "DELETE method required"
    }, status=405)


# Show All Students

@csrf_exempt
def student_list(request):

    if request.method == "GET":

        students = Users.objects.all().order_by("-id")

        data = []

        for student in students:
            data.append({
                "id": student.id,
                "name": student.name,
                "email": student.email,
                "phone": student.phone,
                "course": student.course
            })

        return JsonResponse(data, safe=False)

    return JsonResponse({
        "message": "GET method required"
    }, status=405)


import os
import getpass

print("Render PostgreSQL Admin Setup")

database_url = getpass.getpass("Paste Render External Database URL: ")
email = input("Enter Admin Email: ").strip()
username = input("Enter Admin Username: ").strip()
password = getpass.getpass("Enter New Admin Password: ")

os.environ["DATABASE_URL"] = database_url
os.environ["DJANGO_SETTINGS_MODULE"] = "myproject.settings"

import django
django.setup()

from django.contrib.auth.models import User

user = User.objects.filter(email__iexact=email).first()

if user is None:
    user = User(username=username, email=email)

user.username = username
user.email = email
user.is_staff = True
user.is_superuser = True
user.is_active = True
user.set_password(password)
user.save()

print("Admin account created successfully!")

from django.db import models

class ContactMessage(models.Model):
    name =models.CharField(max_length=50)
    email =models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
    
class Project(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    # image =models.ImageField(upload_to='projects/')
    link =models.URLField(blank=True, null=True)
    tech_stack = models.CharField(max_length=50)
    duration = models.CharField(max_length=50, blank=True, null=True)
    project_type = models.CharField(max_length=100)
    created_at =models.DateTimeField(auto_now=True)     

    def __str__(self):
        return self.title

class Experience(models.Model):
    company = models.CharField(max_length=200)
    position = models.CharField(max_length=200)
    description = models.TextField()
    duration = models.CharField(max_length=100) # e.g., Jan year - Present etc 
    order = models.IntegerField(default=0) # Sort karne ke liye

    def __str__(self):
        return f"{self.position} at {self.company}"

class Post(models.Model):
    title = models.CharField(max_length=200)
    summary = models.TextField(max_length=500)
    content = models.TextField()
    image = models.ImageField(upload_to='blog_pics/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class Certificate(models.Model):
    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=100) # e.g., Google,etc
    image = models.ImageField(upload_to='certificates/')
    date_earned = models.DateField()
    verify_url = models.URLField(blank=True) # Optional link for future use

    def __str__(self):
        return self.title    
from django.shortcuts import render
from rest_framework import status, viewsets
from .models import ContactMessage, Project, Experience, Post, Certificate 
from .serializers import ContactMessageSerilaizer
from .serializers import ProjectSerializer
from .serializers import ExperienceSerializer
from .serializers import PostSerializer
from .serializers import CertificateSerializer
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework.response import Response
from django.core.mail import send_mail



class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerilaizer
    permission_classes = [IsAuthenticated] #  only logged-in admin can access only for admin...

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]        
        return [IsAuthenticated()]    #  Admin dashboard


    def create(self,request,*args,**kwargs):
        serializer = self.get_serializer(data = request.data)
        serializer.is_valid(raise_exception = True)
        self.perform_create(serializer)

        data = serializer.validated_data
        name = data['name']
        email = data['email']
        message = data['message']

        subject = f"New Contact Message from {name}"
        body = f"""

Name:{name}
Email:{email}

Message:
{message}
"""
        send_mail(
            subject,
            body,
           'kdlsamir10@gmail.com',        # FROM
            ['kdlsamir10@gmail.com'],      # TO (admin)
            fail_silently = False
        )
        print("Email sent successfully")
         
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status = status.HTTP_201_CREATED, headers = headers)  


class ProjectViewSet(viewsets.ModelViewSet):
    queryset =Project.objects.all().order_by('-created_at') # Latest First
    serializer_class = ProjectSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]       
        return [IsAuthenticated()]    
    

class ExperienceViewSet(viewsets.ModelViewSet):
    queryset =Experience.objects.all().order_by('-order') # Latest First
    serializer_class = ExperienceSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]       
        return [IsAuthenticated()]      
    

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all().order_by('-created_at') # Newest blog first
    serializer_class = PostSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]        
        return [IsAuthenticated()]    


class CertificateViewSet(viewsets.ModelViewSet):
    queryset =Certificate.objects.all().order_by('-date_earned')
    serializer_class = CertificateSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]        
        return [IsAuthenticated()]     
    

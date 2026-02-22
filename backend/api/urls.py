from django.urls import path,include
from rest_framework.routers import DefaultRouter

from .views import ContactMessageViewSet
from .views import ProjectViewSet
from .views import ExperienceViewSet
from .views import PostViewSet
from .views import CertificateViewSet

router = DefaultRouter()
router.register('contact',ContactMessageViewSet,basename='contact')
router.register('projects',ProjectViewSet,basename='projects')
router.register('experience',ExperienceViewSet,basename='experience')
router.register('posts',PostViewSet,basename='posts')
router.register('certificates',CertificateViewSet,basename='certificates')


urlpatterns = [
    path('',include(router.urls)),
]


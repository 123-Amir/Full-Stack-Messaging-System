from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmailViewSet, SMSViewSet, WhatsAppViewSet

router = DefaultRouter()
router.register(r'emails', EmailViewSet)
router.register(r'sms', SMSViewSet)
router.register(r'whatsapp', WhatsAppViewSet)

urlpatterns = [
    path('', include(router.urls)),
]

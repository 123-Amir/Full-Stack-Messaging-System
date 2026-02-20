from rest_framework import serializers
from .models import Email, SMS, WhatsApp


class EmailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Email
        fields = ['id', 'recipient', 'subject', 'body', 'created_at']
        read_only_fields = ['id', 'created_at']


class SMSSerializer(serializers.ModelSerializer):
    class Meta:
        model = SMS
        fields = ['id', 'mobile', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']


class WhatsAppSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhatsApp
        fields = ['id', 'number', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']

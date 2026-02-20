from django.contrib import admin
from .models import Email, SMS, WhatsApp


@admin.register(Email)
class EmailAdmin(admin.ModelAdmin):
    list_display = ['id', 'recipient', 'subject', 'created_at']
    search_fields = ['recipient', 'subject']
    list_filter = ['created_at']
    readonly_fields = ['created_at']


@admin.register(SMS)
class SMSAdmin(admin.ModelAdmin):
    list_display = ['id', 'mobile', 'created_at']
    search_fields = ['mobile']
    list_filter = ['created_at']
    readonly_fields = ['created_at']


@admin.register(WhatsApp)
class WhatsAppAdmin(admin.ModelAdmin):
    list_display = ['id', 'number', 'created_at']
    search_fields = ['number']
    list_filter = ['created_at']
    readonly_fields = ['created_at']

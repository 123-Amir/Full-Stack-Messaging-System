from django.db import models

class Email(models.Model):
    recipient = models.EmailField()
    subject = models.CharField(max_length=255, default='')
    body = models.TextField(default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Emails'

    def __str__(self):
        return f"Email to {self.recipient}"


class SMS(models.Model):
    mobile = models.CharField(max_length=20)
    message = models.TextField(default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'SMS'

    def __str__(self):
        return f"SMS to {self.mobile}"


class WhatsApp(models.Model):
    number = models.CharField(max_length=20)
    message = models.TextField(default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"WhatsApp to {self.number}"

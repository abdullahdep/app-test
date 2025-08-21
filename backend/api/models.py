from django.db import models
from django.contrib.auth.models import User


class Labour(models.Model):
    SKILL_CHOICES = [
        ('plumber', 'Plumber'),
        ('electrician', 'Electrician'),
        ('carpenter', 'Carpenter'),
        ('painter', 'Painter'),
        ('cleaner', 'Cleaner'),
        ('gardener', 'Gardener'),
        ('mason', 'Mason'),
        ('driver', 'Driver'),
        ('cook', 'Cook'),
        ('other', 'Other'),
    ]
    
    name = models.CharField(max_length=100)
    skill = models.CharField(max_length=50, choices=SKILL_CHOICES)
    phone = models.CharField(max_length=15, unique=True)
    location = models.CharField(max_length=200)
    availability = models.BooleanField(default=True)
    hourly_rate = models.DecimalField(max_digits=6, decimal_places=2, default=0.00)
    experience_years = models.IntegerField(default=0)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} - {self.get_skill_display()}"

    class Meta:
        ordering = ['-created_at']


class Customer(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, unique=True)
    location = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} - {self.phone}"

    class Meta:
        ordering = ['-created_at']


class ChatMessage(models.Model):
    MESSAGE_TYPES = [
        ('text', 'Text'),
        ('image', 'Image'),
        ('location', 'Location'),
    ]
    
    sender_labour = models.ForeignKey(
        Labour, 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True,
        related_name='sent_messages'
    )
    sender_customer = models.ForeignKey(
        Customer, 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True,
        related_name='sent_messages'
    )
    receiver_labour = models.ForeignKey(
        Labour, 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True,
        related_name='received_messages'
    )
    receiver_customer = models.ForeignKey(
        Customer, 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True,
        related_name='received_messages'
    )
    message = models.TextField()
    message_type = models.CharField(max_length=20, choices=MESSAGE_TYPES, default='text')
    is_read = models.BooleanField(default=False)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        sender = self.sender_labour or self.sender_customer
        receiver = self.receiver_labour or self.receiver_customer
        return f"{sender} to {receiver}: {self.message[:50]}..."

    class Meta:
        ordering = ['timestamp']

    def save(self, *args, **kwargs):
        # Ensure only one sender and one receiver
        if self.sender_labour and self.sender_customer:
            raise ValueError("Message can't have both labour and customer as sender")
        if self.receiver_labour and self.receiver_customer:
            raise ValueError("Message can't have both labour and customer as receiver")
        if not (self.sender_labour or self.sender_customer):
            raise ValueError("Message must have a sender")
        if not (self.receiver_labour or self.receiver_customer):
            raise ValueError("Message must have a receiver")
        super().save(*args, **kwargs)
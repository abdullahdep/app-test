from django.contrib import admin
from .models import Labour, Customer, ChatMessage


@admin.register(Labour)
class LabourAdmin(admin.ModelAdmin):
    list_display = ['name', 'skill', 'phone', 'location', 'availability', 'hourly_rate', 'created_at']
    list_filter = ['skill', 'availability', 'created_at']
    search_fields = ['name', 'phone', 'location', 'skill']
    list_editable = ['availability', 'hourly_rate']
    ordering = ['-created_at']


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'location', 'created_at']
    search_fields = ['name', 'phone', 'location']
    ordering = ['-created_at']


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ['get_sender', 'get_receiver', 'message_preview', 'message_type', 'is_read', 'timestamp']
    list_filter = ['message_type', 'is_read', 'timestamp']
    search_fields = ['message']
    ordering = ['-timestamp']
    readonly_fields = ['timestamp']

    def get_sender(self, obj):
        return obj.sender_labour or obj.sender_customer
    get_sender.short_description = 'Sender'

    def get_receiver(self, obj):
        return obj.receiver_labour or obj.receiver_customer
    get_receiver.short_description = 'Receiver'

    def message_preview(self, obj):
        return obj.message[:50] + '...' if len(obj.message) > 50 else obj.message
    message_preview.short_description = 'Message Preview'
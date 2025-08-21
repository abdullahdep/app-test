from rest_framework import serializers
from .models import Labour, Customer, ChatMessage


class LabourSerializer(serializers.ModelSerializer):
    skill_display = serializers.CharField(source='get_skill_display', read_only=True)
    
    class Meta:
        model = Labour
        fields = [
            'id', 'name', 'skill', 'skill_display', 'phone', 'location', 
            'availability', 'hourly_rate', 'experience_years', 'description',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ['id', 'name', 'phone', 'location', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class ChatMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.SerializerMethodField()
    receiver_name = serializers.SerializerMethodField()
    sender_type = serializers.SerializerMethodField()
    receiver_type = serializers.SerializerMethodField()
    
    class Meta:
        model = ChatMessage
        fields = [
            'id', 'sender_labour', 'sender_customer', 'receiver_labour', 
            'receiver_customer', 'message', 'message_type', 'is_read', 'timestamp',
            'sender_name', 'receiver_name', 'sender_type', 'receiver_type'
        ]
        read_only_fields = ['timestamp']

    def get_sender_name(self, obj):
        if obj.sender_labour:
            return obj.sender_labour.name
        elif obj.sender_customer:
            return obj.sender_customer.name
        return None

    def get_receiver_name(self, obj):
        if obj.receiver_labour:
            return obj.receiver_labour.name
        elif obj.receiver_customer:
            return obj.receiver_customer.name
        return None

    def get_sender_type(self, obj):
        if obj.sender_labour:
            return 'labour'
        elif obj.sender_customer:
            return 'customer'
        return None

    def get_receiver_type(self, obj):
        if obj.receiver_labour:
            return 'labour'
        elif obj.receiver_customer:
            return 'customer'
        return None
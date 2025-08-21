#!/usr/bin/env python
import os
import sys
import django

# Setup Django
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'labour_connect.settings')
django.setup()

from api.models import Labour, Customer, ChatMessage

def create_sample_data():
    print("Creating sample data...")
    
    # Create sample labours
    labours_data = [
        {
            'name': 'John Smith',
            'skill': 'plumber',
            'phone': '+1234567890',
            'location': 'New York, NY',
            'hourly_rate': 25.00,
            'experience_years': 5,
            'description': 'Experienced plumber specializing in residential repairs and installations.'
        },
        {
            'name': 'Maria Garcia',
            'skill': 'cleaner',
            'phone': '+1234567891',
            'location': 'Los Angeles, CA',
            'hourly_rate': 20.00,
            'experience_years': 3,
            'description': 'Professional house cleaner with attention to detail.'
        },
        {
            'name': 'David Wilson',
            'skill': 'electrician',
            'phone': '+1234567892',
            'location': 'Chicago, IL',
            'hourly_rate': 30.00,
            'experience_years': 8,
            'description': 'Licensed electrician for all your electrical needs.'
        },
        {
            'name': 'Sarah Johnson',
            'skill': 'painter',
            'phone': '+1234567893',
            'location': 'Houston, TX',
            'hourly_rate': 22.00,
            'experience_years': 4,
            'description': 'Interior and exterior painting specialist.'
        },
        {
            'name': 'Michael Brown',
            'skill': 'carpenter',
            'phone': '+1234567894',
            'location': 'Phoenix, AZ',
            'hourly_rate': 28.00,
            'experience_years': 10,
            'description': 'Custom carpentry and furniture making expert.'
        },
        {
            'name': 'Lisa Davis',
            'skill': 'gardener',
            'phone': '+1234567895',
            'location': 'Seattle, WA',
            'hourly_rate': 18.00,
            'experience_years': 6,
            'description': 'Garden maintenance and landscape design.'
        }
    ]
    
    for labour_data in labours_data:
        labour, created = Labour.objects.get_or_create(
            phone=labour_data['phone'],
            defaults=labour_data
        )
        if created:
            print(f"Created labour: {labour.name}")
    
    # Create sample customers
    customers_data = [
        {
            'name': 'Alice Cooper',
            'phone': '+1555123456',
            'location': 'New York, NY'
        },
        {
            'name': 'Bob Miller',
            'phone': '+1555123457',
            'location': 'Los Angeles, CA'
        },
        {
            'name': 'Carol White',
            'phone': '+1555123458',
            'location': 'Chicago, IL'
        }
    ]
    
    for customer_data in customers_data:
        customer, created = Customer.objects.get_or_create(
            phone=customer_data['phone'],
            defaults=customer_data
        )
        if created:
            print(f"Created customer: {customer.name}")
    
    # Create sample chat messages
    labour1 = Labour.objects.get(phone='+1234567890')  # John Smith
    customer1 = Customer.objects.get(phone='+1555123456')  # Alice Cooper
    
    messages = [
        {
            'sender_customer': customer1,
            'receiver_labour': labour1,
            'message': 'Hi John, I need help with a leaky faucet. Are you available?',
        },
        {
            'sender_labour': labour1,
            'receiver_customer': customer1,
            'message': 'Hello Alice! Yes, I can help you with that. When would be a good time?',
        },
        {
            'sender_customer': customer1,
            'receiver_labour': labour1,
            'message': 'How about tomorrow morning around 10 AM?',
        },
        {
            'sender_labour': labour1,
            'receiver_customer': customer1,
            'message': 'Perfect! I\'ll be there at 10 AM. My rate is $25/hour. Is that okay?',
        },
        {
            'sender_customer': customer1,
            'receiver_labour': labour1,
            'message': 'That sounds reasonable. See you tomorrow!',
        },
    ]
    
    for message_data in messages:
        message, created = ChatMessage.objects.get_or_create(
            sender_customer=message_data.get('sender_customer'),
            sender_labour=message_data.get('sender_labour'),
            receiver_customer=message_data.get('receiver_customer'),
            receiver_labour=message_data.get('receiver_labour'),
            message=message_data['message'],
            defaults=message_data
        )
        if created:
            print(f"Created message: {message.message[:30]}...")
    
    print("Sample data created successfully!")

if __name__ == '__main__':
    create_sample_data()
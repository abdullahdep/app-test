from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q
from .models import Labour, Customer, ChatMessage
from .serializers import LabourSerializer, CustomerSerializer, ChatMessageSerializer


class LabourListView(generics.ListCreateAPIView):
    queryset = Labour.objects.all()
    serializer_class = LabourSerializer

    def get_queryset(self):
        queryset = Labour.objects.all()
        skill = self.request.query_params.get('skill', None)
        location = self.request.query_params.get('location', None)
        available = self.request.query_params.get('available', None)
        
        if skill:
            queryset = queryset.filter(skill=skill)
        if location:
            queryset = queryset.filter(location__icontains=location)
        if available:
            queryset = queryset.filter(availability=available.lower() == 'true')
            
        return queryset


class LabourDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Labour.objects.all()
    serializer_class = LabourSerializer


class CustomerListView(generics.ListCreateAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer


class CustomerDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer


@api_view(['GET', 'POST'])
def chat_messages(request):
    if request.method == 'GET':
        # Get messages between specific users
        labour_id = request.query_params.get('labour_id')
        customer_id = request.query_params.get('customer_id')
        
        if not labour_id or not customer_id:
            return Response(
                {'error': 'Both labour_id and customer_id are required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Get all messages between these two users
        messages = ChatMessage.objects.filter(
            Q(sender_labour_id=labour_id, receiver_customer_id=customer_id) |
            Q(sender_customer_id=customer_id, receiver_labour_id=labour_id)
        ).order_by('timestamp')
        
        serializer = ChatMessageSerializer(messages, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = ChatMessageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def chat_conversations(request):
    """Get all conversations for a specific user"""
    user_type = request.query_params.get('user_type')  # 'labour' or 'customer'
    user_id = request.query_params.get('user_id')
    
    if not user_type or not user_id:
        return Response(
            {'error': 'Both user_type and user_id are required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    conversations = []
    
    if user_type == 'labour':
        # Find all customers this labour has chatted with
        customer_messages = ChatMessage.objects.filter(
            Q(sender_labour_id=user_id) | Q(receiver_labour_id=user_id)
        ).values_list('sender_customer_id', 'receiver_customer_id').distinct()
        
        customer_ids = set()
        for sender_id, receiver_id in customer_messages:
            if sender_id:
                customer_ids.add(sender_id)
            if receiver_id:
                customer_ids.add(receiver_id)
        
        for customer_id in customer_ids:
            customer = Customer.objects.get(id=customer_id)
            last_message = ChatMessage.objects.filter(
                Q(sender_labour_id=user_id, receiver_customer_id=customer_id) |
                Q(sender_customer_id=customer_id, receiver_labour_id=user_id)
            ).last()
            
            conversations.append({
                'user_id': customer.id,
                'user_name': customer.name,
                'user_type': 'customer',
                'last_message': last_message.message if last_message else '',
                'timestamp': last_message.timestamp if last_message else None
            })
    
    elif user_type == 'customer':
        # Find all labours this customer has chatted with
        labour_messages = ChatMessage.objects.filter(
            Q(sender_customer_id=user_id) | Q(receiver_customer_id=user_id)
        ).values_list('sender_labour_id', 'receiver_labour_id').distinct()
        
        labour_ids = set()
        for sender_id, receiver_id in labour_messages:
            if sender_id:
                labour_ids.add(sender_id)
            if receiver_id:
                labour_ids.add(receiver_id)
        
        for labour_id in labour_ids:
            labour = Labour.objects.get(id=labour_id)
            last_message = ChatMessage.objects.filter(
                Q(sender_customer_id=user_id, receiver_labour_id=labour_id) |
                Q(sender_labour_id=labour_id, receiver_customer_id=user_id)
            ).last()
            
            conversations.append({
                'user_id': labour.id,
                'user_name': labour.name,
                'user_type': 'labour',
                'skill': labour.get_skill_display(),
                'last_message': last_message.message if last_message else '',
                'timestamp': last_message.timestamp if last_message else None
            })
    
    return Response(conversations)


@api_view(['POST'])
def mark_messages_read(request):
    """Mark messages as read"""
    labour_id = request.data.get('labour_id')
    customer_id = request.data.get('customer_id')
    user_type = request.data.get('user_type')  # who is marking as read
    
    if not all([labour_id, customer_id, user_type]):
        return Response(
            {'error': 'labour_id, customer_id, and user_type are required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Mark messages as read based on who is the receiver
    if user_type == 'labour':
        ChatMessage.objects.filter(
            sender_customer_id=customer_id,
            receiver_labour_id=labour_id,
            is_read=False
        ).update(is_read=True)
    elif user_type == 'customer':
        ChatMessage.objects.filter(
            sender_labour_id=labour_id,
            receiver_customer_id=customer_id,
            is_read=False
        ).update(is_read=True)
    
    return Response({'status': 'Messages marked as read'})
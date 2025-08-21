from django.urls import path
from . import views

urlpatterns = [
    # Labour endpoints
    path('labours/', views.LabourListView.as_view(), name='labour-list'),
    path('labours/<int:pk>/', views.LabourDetailView.as_view(), name='labour-detail'),
    
    # Customer endpoints
    path('customers/', views.CustomerListView.as_view(), name='customer-list'),
    path('customers/<int:pk>/', views.CustomerDetailView.as_view(), name='customer-detail'),
    
    # Chat endpoints
    path('chat/', views.chat_messages, name='chat-messages'),
    path('conversations/', views.chat_conversations, name='chat-conversations'),
    path('chat/read/', views.mark_messages_read, name='mark-messages-read'),
]
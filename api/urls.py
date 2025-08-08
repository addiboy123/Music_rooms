from django.urls import path
from . import views

urlpatterns = [
    path('room', views.RoomView.as_view(),name='room'),
    path('create_room', views.CreateRoomView.as_view(),name='create_room'),
    path('get_room',views.GetRoom.as_view(),name='get-room'),
    path('join_room',views.JoinRoom.as_view(),name='join-room'),
    path('join_room',views.JoinRoom.as_view(),name='join-room'),
    path('user_in_room',views.UserInRoom.as_view(),name='user-in-room'),
    path('leave_room',views.LeaveRoom.as_view(),name='leave-room'),
    path('update_room',views.UpdateRoom.as_view(),name='update-room'),
]
from django.urls import path
from . import views

urlpatterns = [
    path('get_auth_url', views.AuthURL.as_view(),name='get_auth_url'),
    path('redirect', views.spotify_callback,name='redirect'),
    path('is_authenticated', views.IsAuthenticated.as_view(),name='is_authenticated'),
    path('current_song', views.CurrentSong.as_view(),name='current_song'),
    path('pause_song', views.PauseSong.as_view(),name='pause_song'),
    path('play_song', views.PlaySong.as_view(),name='play_song'),
    path('skip_song', views.SkipSong.as_view(),name='skip_song'),
]
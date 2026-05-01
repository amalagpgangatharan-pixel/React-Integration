from django.urls import path
from . import views

urlpatterns = [
    path('books/', views.books),
    path('books/<int:id>/', views.book_detail),
    path('cart/', views.cart),
    path('cart/<int:id>/', views.delete_cart),
]
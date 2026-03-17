from django.contrib import admin
from .models import Service

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'price', 'rating', 'expertname']
    search_fields = ['name', 'expertname']
    list_filter = ['rating', 'price', 'created_at']

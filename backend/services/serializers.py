from rest_framework import serializers
from .models import Service

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'rating', 'price', 'duration', 'image', 'expertname', 'created_at', 'updated_at']
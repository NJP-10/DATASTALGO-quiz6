from django.core.management.base import BaseCommand
from services.models import Service


class Command(BaseCommand):
    help = 'Populate the database with initial service data'

    def handle(self, *args, **options):
        services_data = [
            {
                'name': 'Standard Cleaning',
                'description': 'A thorough cleaning of your home, including dusting, vacuuming, mopping, and bathroom cleaning.',
                'rating': 4.5,
                'price': 100,
                'duration': '2 hours',
                'image': 'https://via.placeholder.com/150',
                'expertname': 'John Doe',
            },
            {
                'name': 'Deep Cleaning',
                'description': 'A more intensive cleaning service that includes everything in the standard cleaning, plus additional attention to detail and hard-to-reach areas.',
                'rating': 4.8,
                'price': 150,
                'duration': '3 hours',
                'image': 'https://via.placeholder.com/150',
                'expertname': 'Jane Smith',
            },
            {
                'name': 'Move-In/Move-Out Cleaning',
                'description': 'A comprehensive cleaning service designed for those moving in or out of a home, ensuring the space is spotless and ready for the next occupant.',
                'rating': 4.7,
                'price': 200,
                'duration': '4 hours',
                'image': 'https://via.placeholder.com/150',
                'expertname': 'Emily Johnson',
            },
            {
                'name': 'Green Cleaning',
                'description': 'An eco-friendly cleaning service that uses environmentally safe products and practices to clean your home.',
                'rating': 4.6,
                'price': 120,
                'duration': '2.5 hours',
                'image': 'https://via.placeholder.com/150',
                'expertname': 'Michael Brown',
            },
        ]

        for service_data in services_data:
            service, created = Service.objects.get_or_create(
                name=service_data['name'],
                defaults=service_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f"Created service: {service.name}"))
            else:
                self.stdout.write(self.style.WARNING(f"Service already exists: {service.name}"))

        self.stdout.write(self.style.SUCCESS('Successfully populated services'))

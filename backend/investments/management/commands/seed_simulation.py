from decimal import Decimal
from django.core.management.base import BaseCommand
from django.db import transaction
from investments.models import InvestmentPlan

class Command(BaseCommand):
    help = "Create fictional testing plans without updating existing configuration."

    @transaction.atomic
    def handle(self, *args, **options):
        for index, name in enumerate(("Basics", "Allocation", "Diversification", "Risk", "Review", "Scenarios"), 1):
            InvestmentPlan.objects.get_or_create(name=f"Fictional {name}", defaults={
                "minimum": Decimal("1"), "maximum": Decimal("1000"), "duration_days": 7 * index,
                "illustrative_rate": Decimal(index) / 2, "active": False,
            })
        self.stdout.write("Fictional configuration is ready.")

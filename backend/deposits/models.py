from django.db import models
from django.db.models import Case, IntegerField, Value, When
from ledger.records import Method, RequestRecord

class DepositMethod(Method):
    class CoinType(models.TextChoices):
        BITCOIN = "btc", "Bitcoin (BTC)"
        ETHEREUM = "eth", "Ethereum (ETH)"
        TETHER_ERC20 = "usdt-erc20", "Tether (USDT) - ERC20"
        TETHER_TRC20 = "usdt-trc20", "Tether (USDT) - TRC20"
        DOGECOIN = "doge", "Dogecoin (DOGE)"

    identifier_label = models.CharField(max_length=64, blank=True, default="")
    coin_type = models.CharField(max_length=10, choices=CoinType.choices, blank=True, default="", editable=False)

    @classmethod
    def in_display_order(cls, queryset):
        priority = Case(
            *(When(coin_type=coin, then=Value(index)) for index, coin in enumerate(cls.CoinType.values)),
            default=Value(len(cls.CoinType)), output_field=IntegerField(),
        )
        return queryset.order_by(priority, "pk")

    @property
    def identifier(self):
        if self.identifier_label:
            return self.identifier_label
        return f"SIMULATION-ONLY:{self.identifier_label or self.code}:NON-PAYABLE"

class Deposit(RequestRecord):
    class Status(models.TextChoices):
        PENDING = "pending"
        CONFIRMED = "confirmed"
        REJECTED = "rejected"
        EXPIRED = "expired"

    method = models.ForeignKey(DepositMethod, on_delete=models.PROTECT)
    status = models.CharField(max_length=12, choices=Status.choices, default=Status.PENDING)


class DepositProof(models.Model):
    deposit = models.OneToOneField(Deposit, on_delete=models.PROTECT, related_name="proof")
    image = models.BinaryField(editable=False)
    content_type = models.CharField(max_length=16, editable=False)
    digest = models.CharField(max_length=64, editable=False)
    uploaded_at = models.DateTimeField(auto_now_add=True)

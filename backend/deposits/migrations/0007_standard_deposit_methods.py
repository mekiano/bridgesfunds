import re

from django.db import migrations, models
from django.utils.text import slugify


STANDARD_METHODS = (
    ("btc", "Bitcoin (BTC)"),
    ("eth", "Ethereum (ETH)"),
    ("usdt-erc20", "Tether (USDT) - ERC20"),
    ("usdt-trc20", "Tether (USDT) - TRC20"),
    ("doge", "Dogecoin (DOGE)"),
)


def coin_type(label):
    tokens = set(slugify(label).split("-"))
    if tokens & {"tether", "usdt"}:
        if "erc20" in tokens or {"erc", "20"} <= tokens:
            return "usdt-erc20"
        if "trc20" in tokens or {"trc", "20"} <= tokens:
            return "usdt-trc20"
        return ""
    if tokens & {"bitcoin", "btc"}:
        return "btc"
    if tokens & {"ethereum", "eth"}:
        return "eth"
    if tokens & {"dogecoin", "doge"}:
        return "doge"
    return ""


def configure_methods(apps, schema_editor):
    DepositMethod = apps.get_model("deposits", "DepositMethod")
    methods = DepositMethod.objects.using(schema_editor.connection.alias)
    legacy_codes = {f"fictional-{index}": (kind, name)
                    for index, (kind, name) in enumerate(STANDARD_METHODS, 1)}
    present = set()

    for method in methods.order_by("pk").iterator():
        if method.code in legacy_codes:
            kind, name = legacy_codes[method.code]
            number = method.code.rsplit("-", 1)[1]
            if method.name == f"Fictional method {number}":
                method.name = name
        else:
            original_name = re.sub(r"-[0-9a-f]{12}$", "", method.code)
            kind = coin_type(original_name) or coin_type(method.name)
        if kind:
            method.coin_type = kind
            method.save(update_fields=["coin_type", "name"])
            present.add(kind)

    for code, (kind, name) in legacy_codes.items():
        if kind not in present:
            methods.create(code=code, name=name, coin_type=kind)


class Migration(migrations.Migration):
    dependencies = [("deposits", "0006_alter_depositmethod_identifier_label")]

    operations = [
        migrations.AddField(
            model_name="depositmethod",
            name="coin_type",
            field=models.CharField(max_length=10, choices=STANDARD_METHODS, blank=True, default="", editable=False),
        ),
        migrations.RunPython(configure_methods, migrations.RunPython.noop),
    ]

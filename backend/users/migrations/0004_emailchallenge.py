import uuid

import django.utils.timezone
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("users", "0003_authsession")]

    operations = [
        migrations.CreateModel(
            name="EmailChallenge",
            fields=[
                ("key", models.CharField(max_length=64, primary_key=True, serialize=False)),
                ("nonce", models.UUIDField(default=uuid.uuid4)),
                ("binding", models.CharField(max_length=64, blank=True)),
                ("code_digest", models.CharField(max_length=64, blank=True)),
                ("sent_at", models.DateTimeField(null=True)),
                ("window_started_at", models.DateTimeField(default=django.utils.timezone.now)),
                ("attempts", models.PositiveSmallIntegerField(default=0)),
                ("send_count", models.PositiveSmallIntegerField(default=0)),
            ],
        ),
    ]

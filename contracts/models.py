from django.db import models


class Contract(models.Model):
    STATUS_CHOICES = [
        ("uploaded", "Uploaded"),
        ("processing", "Processing"),
        ("analyzed", "Analyzed"),
        ("failed", "Failed"),
    ]

    file = models.FileField(upload_to="contracts/")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="uploaded")
    original_filename = models.CharField(max_length=255, blank=True)
    risk_score = models.IntegerField(blank=True, null=True)
    keywords = models.JSONField(blank=True, null=True)
    file_text = models.TextField(blank=True, null=True)
    error_message = models.TextField(blank=True, null=True)
    observation = models.TextField(blank=True, null=True)
    recommendation = models.TextField(blank=True, null=True)
    over_all_summary = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Contract {self.id}"

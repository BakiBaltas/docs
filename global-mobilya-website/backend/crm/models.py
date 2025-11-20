from django.db import models
from django.utils import timezone
from products.models import Product

class Customer(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True, blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Offer(models.Model):
    STATUS_CHOICES = (
        ('draft', 'Taslak'),
        ('sent', 'Gönderildi'),
        ('accepted', 'Kabul Edildi'),
        ('rejected', 'Reddedildi'),
    )

    customer = models.ForeignKey(Customer, related_name='offers', on_delete=models.CASCADE)
    offer_date = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='draft')
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Teklif #{self.id} - {self.customer.name}"

class OfferItem(models.Model):
    offer = models.ForeignKey(Offer, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, related_name='offer_items', on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2) # Will be populated from Product later

    def __str__(self):
        return f"{self.quantity} x {self.product.name} @ {self.offer}"

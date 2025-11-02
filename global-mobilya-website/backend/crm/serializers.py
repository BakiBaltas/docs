from rest_framework import serializers
from .models import Customer, Offer, OfferItem
from products.serializers import ProductSerializer

class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ('id', 'name', 'email', 'phone', 'address', 'created_at')

class OfferItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = OfferItem
        fields = ('id', 'product', 'quantity', 'unit_price')

class OfferSerializer(serializers.ModelSerializer):
    customer = CustomerSerializer(read_only=True)
    items = OfferItemSerializer(many=True, read_only=True)

    class Meta:
        model = Offer
        fields = ('id', 'customer', 'offer_date', 'status', 'total_amount', 'created_at', 'items')

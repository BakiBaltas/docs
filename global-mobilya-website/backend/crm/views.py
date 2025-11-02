from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Customer, Offer, OfferItem, Product
from .serializers import CustomerSerializer, OfferSerializer

class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer

class OfferViewSet(viewsets.ModelViewSet):
    queryset = Offer.objects.all()
    serializer_class = OfferSerializer

    @action(detail=False, methods=['post'])
    def create_with_items(self, request):
        data = request.data
        customer_id = data.get('customer')
        items_data = data.get('items', [])

        if not customer_id or not items_data:
            return Response({'error': 'Customer and items are required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            customer = Customer.objects.get(id=customer_id)
        except Customer.DoesNotExist:
            return Response({'error': 'Customer not found.'}, status=status.HTTP_404_NOT_FOUND)

        offer = Offer.objects.create(customer=customer, status=data.get('status', 'draft'))
        total_amount = 0

        for item_data in items_data:
            try:
                product = Product.objects.get(id=item_data.get('product'))
                quantity = int(item_data.get('quantity', 1))
                unit_price = float(item_data.get('unit_price', 0))
                OfferItem.objects.create(
                    offer=offer,
                    product=product,
                    quantity=quantity,
                    unit_price=unit_price
                )
                total_amount += quantity * unit_price
            except Product.DoesNotExist:
                offer.delete() # Rollback offer creation
                return Response({'error': f"Product with id {item_data.get('product')} not found."}, status=status.HTTP_404_NOT_FOUND)
            except (ValueError, TypeError):
                offer.delete() # Rollback offer creation
                return Response({'error': 'Invalid quantity or unit price.'}, status=status.HTTP_400_BAD_REQUEST)

        offer.total_amount = total_amount
        offer.save()
        serializer = self.get_serializer(offer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

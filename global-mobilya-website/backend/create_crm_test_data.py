from crm.models import Customer, Offer, OfferItem
from products.models import Product, Category

# Get or create a customer
customer, _ = Customer.objects.get_or_create(
    name='Test Müşterisi',
    defaults={'email': 'test@example.com', 'phone': '1234567890'}
)

# Get the sample product
try:
    product = Product.objects.get(name='Örnek Kapak Modeli')

    # Create an offer
    offer, created = Offer.objects.get_or_create(
        customer=customer,
        status='draft',
        defaults={'total_amount': 150.00} # Sample amount
    )

    if created:
        # Add an item to the offer
        OfferItem.objects.create(
            offer=offer,
            product=product,
            quantity=1,
            unit_price=150.00 # Sample price
        )
        print("Örnek teklif ve müşteri başarıyla oluşturuldu.")
    else:
        print("Teklif zaten mevcut.")

except Product.DoesNotExist:
    print("HATA: 'Örnek Kapak Modeli' bulunamadı. Lütfen önce Faz 1'deki migration'ı çalıştırdığınızdan emin olun.")
except Exception as e:
    print(f"Bir hata oluştu: {e}")

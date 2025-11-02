from django.contrib import admin
from .models import Customer, Offer, OfferItem

class OfferItemInline(admin.TabularInline):
    model = OfferItem
    extra = 1  # Show 1 extra empty form by default

@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'created_at')
    search_fields = ('name', 'email', 'phone')

@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ('id', 'customer', 'offer_date', 'status', 'total_amount')
    list_filter = ('status', 'offer_date')
    search_fields = ('customer__name',)
    inlines = [OfferItemInline]

    def save_model(self, request, obj, form, change):
        # Note: This is a simplified total calculation.
        # In a real app, this would be more complex, likely triggered by OfferItem changes.
        total = sum(item.quantity * item.unit_price for item in form.instance.items.all())
        obj.total_amount = total
        super().save_model(request, obj, form, change)

admin.site.register(OfferItem) # Optional: if you want to manage OfferItems directly

from rest_framework.routers import DefaultRouter
from .views import CustomerViewSet, OfferViewSet

router = DefaultRouter()
router.register(r'customers', CustomerViewSet, basename='customer')
router.register(r'offers', OfferViewSet, basename='offer')

urlpatterns = router.urls

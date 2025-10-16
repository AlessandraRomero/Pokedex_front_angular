from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UsuarioViewSet, TipoPokemonViewSet, PokemonUsuarioViewSet

router = DefaultRouter()
router.register(r'usuarios', UsuarioViewSet)
router.register(r'tipos', TipoPokemonViewSet)
router.register(r'pokemons', PokemonUsuarioViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
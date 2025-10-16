from rest_framework import serializers
from .models import Usuario, TipoPokemon, PokemonUsuario

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ['id', 'nome', 'login', 'email']

class TipoPokemonSerializer(serializers.ModelSerializer):
    class Meta:
        model = TipoPokemon
        fields = ['id', 'descricao']

class PokemonUsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = PokemonUsuario
        fields = '__all__'
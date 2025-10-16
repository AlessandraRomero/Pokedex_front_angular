from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    nome = models.CharField(max_length=100)
    login = models.CharField(max_length=100, unique=True)
    email = models.EmailField(unique=True)
    dt_inclusao = models.DateTimeField(auto_now_add=True)
    dt_alteracao = models.DateTimeField(auto_now=True)

    USERNAME_FIELD = 'login'
    REQUIRED_FIELDS = ['email', 'nome']

    def __str__(self):
        return self.nome

class TipoPokemon(models.Model):
    descricao = models.CharField(max_length=50)

    def __str__(self):
        return self.descricao

class PokemonUsuario(models.Model):
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE)
    tipo_pokemon = models.ForeignKey(TipoPokemon, on_delete=models.SET_NULL, null=True)
    nome = models.CharField(max_length=100)
    imagem_url = models.URLField()
    grupo_batalha = models.BooleanField(default=False)
    favorito = models.BooleanField(default=False)
    dt_inclusao = models.DateTimeField(auto_now_add=True)
    dt_alteracao = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.nome} ({self.usuario.login})"
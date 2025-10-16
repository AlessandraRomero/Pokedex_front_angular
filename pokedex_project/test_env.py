from decouple import Config, RepositoryEnv
from decouple import Csv

config = Config(repository=RepositoryEnv('.env'))

# Aqui usamos Csv() — com parênteses — para instanciar corretamente
hosts = config('ALLOWED_HOSTS', cast=Csv())
print("ALLOWED_HOSTS:", hosts)
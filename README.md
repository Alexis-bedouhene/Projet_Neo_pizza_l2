# NEO PIZZA — Catalogue de pizzas

Application web client/serveur basée sur le dépôt `pizzaAPI`, avec un catalogue de **10 pizzas**, une **recherche côté API** (nom et ingrédients) et une interface **Bootstrap 5.3**.

## Fonctionnalités

- **Catalogue enrichi** : 10 pizzas chargées depuis la fixture `pizzas/fixtures/pizzas.json`.
- **API REST** (Django REST Framework) : liste complète, détail d'une pizza et filtrage
- **Recherche serveur** sur le nom et les ingrédients
- **Client web** (HTML, JavaScript , Bootstrap ) :
- barre de navigation sombre avec accès direct à l'API JSON.

## Structure du projet

```text
pizzaAPI/
├── manage.py
├── pizzaapi/               
├── pizzas/
│   ├── fixtures/
│   │   └── pizzas.json      
│   ├── models.py
│   ├── serializers.py
│   └── views.py             
└── client/
    ├── index.html          
    ├── index.mjs           
    ├── pizza.html           
    └── pizza.mjs
```
## Installation et lancement

### 1. Back-end (Django)

Depuis la racine du projet  :

```
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py loaddata pizzas
python manage.py runserve
```
L'API est accessible sur `http://127.0.0.1:8000/api/pizzas/`.


### 2. Front-end (client)

1. Laissez `python manage.py runserver` actif.
2. Ouvrez `client/index.html` avec **VS Code Live Server** (ne pas ouvrir le fichier directement en `file://`).

## Technologies

- **Back-end** : Python, Django, Django REST Framework, `django-cors-headers`, SQLite
- **Front-end** : HTML5, JavaScript ( `fetch`), Bootstrap , DOMPurify